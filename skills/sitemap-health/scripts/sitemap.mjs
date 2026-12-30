#!/usr/bin/env node
// Visits the addresses in a sitemap and reports the ones that should not be there. Needs Node 18 or newer, no packages.
import { gunzipSync } from "node:zlib";

const HELP = `node sitemap.mjs <address of the sitemap> [--max 200] [--at-once 8]

  --max 200     visit at most this many addresses, spread evenly over the list
  --at-once 8   how many at the same time (1 to 20)

Exit code 1 if something is wrong. Use it on your own sites.`;
const args = process.argv.slice(2), option = (name, fallback) => { const i = args.indexOf(name); return i < 0 ? fallback : Number(args[i + 1]); };
const max = option("--max", 200), atOnce = option("--at-once", 8), start = args.find((a) => /^https?:\/\//.test(a));
if (args.includes("--help") || !start || !(max > 0) || !(atOnce >= 1 && atOnce <= 20)) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }

const get = (url, redirect = "manual") => fetch(url, { redirect, signal: AbortSignal.timeout(15000), headers: { "user-agent": "sitemap-health-check", accept: "text/html,application/xml;q=0.9,*/*;q=0.5" } });
const decode = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&").trim();
const inner = (s, tag) => decode(s.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? "");
const entries = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => ({ loc: inner(m[1], "loc"), lastmod: inner(m[1], "lastmod") })).filter((x) => x.loc);

// 1. Read the sitemap, and the further ones if it is an index.
const pages = [], maps = [start], seen = new Set();
while (maps.length) {
  const m = maps.shift();
  if (seen.has(m)) continue;
  seen.add(m);
  let body;
  try {
    const r = await get(m, "follow");
    if (!r.ok) throw new Error("answer " + r.status);
    const b = Buffer.from(await r.arrayBuffer());
    body = (b[0] === 0x1f && b[1] === 0x8b ? gunzipSync(b) : b).toString("utf8");
  } catch (e) { console.error(`Cannot read ${m}: ${e.cause?.code ?? e.message}`); process.exit(2); }
  if (!/<(urlset|sitemapindex)\b/.test(body)) { console.error(`${m} is not a sitemap.`); process.exit(2); }
  for (const x of entries(body, "sitemap")) maps.push(x.loc);
  for (const x of entries(body, "url")) pages.push(x);
}

// 2. What can be seen without visiting anything.
const host = new URL(start).host, problems = new Map(), note = (kind, line) => problems.set(kind, [...(problems.get(kind) ?? []), line]);
const count = new Map();
for (const p of pages) count.set(p.loc, (count.get(p.loc) ?? 0) + 1);
for (const [u, n] of count) if (n > 1) note("Listed more than once", `${u}  (${n} times)`);
const usable = [];
for (const u of count.keys()) { if (!URL.canParse(u)) note("Not a full address", u); else if (new URL(u).host !== host) note("On another host", u); else usable.push(u); }
const days = pages.map((p) => p.lastmod.slice(0, 10)).filter(Boolean);
if (days.length > 5 && new Set(days).size === 1) note("Every page has the same lastmod, so search engines will ignore it", days[0]);

// 3. Visit the pages.
const same = (a, b) => { const plain = (u) => { const x = new URL(u); x.hash = ""; return x.href; }; return plain(a) === plain(b); };
const chosen = usable.length <= max ? usable : Array.from({ length: max }, (_, i) => usable[Math.floor((i * usable.length) / max)]);
async function visit(u) {
  let r;
  try { r = await get(u); } catch (e) { return note("No answer", `${u}  (${e.name === "TimeoutError" ? "15 seconds" : e.cause?.code ?? e.message})`); }
  if (r.status >= 300 && r.status < 400) return note("Redirected, list the target instead", `${u}  to  ${r.headers.get("location")}`);
  if (r.status !== 200) return note(`Answer ${r.status}`, u);
  if (/noindex/i.test(r.headers.get("x-robots-tag") ?? "")) return note("Set to noindex", u + "  (header)");
  if (!/html/.test(r.headers.get("content-type") ?? "")) return;
  const html = (await r.text()).replace(/<!--[\s\S]*?-->/g, "");
  const value = (rule, name) => decode((html.match(rule)?.[0] ?? "").match(new RegExp(`\\b${name}\\s*=\\s*["']?([^"'>]+)`, "i"))?.[1] ?? "");
  if (/noindex/i.test(value(/<meta\b[^>]*\bname\s*=\s*["']?robots\b[^>]*>/i, "content"))) note("Set to noindex", u);
  const main = value(/<link\b[^>]*\brel\s*=\s*["']?canonical\b[^>]*>/i, "href");
  if (main && !same(new URL(main, u).href, u)) note("Canonical points somewhere else", `${u}  to  ${main}`);
}
const queue = [...chosen];
await Promise.all(Array.from({ length: Math.min(atOnce, queue.length) }, async () => { while (queue.length) await visit(queue.shift()); }));

for (const [kind, list] of problems) {
  console.log(`\n${kind}: ${list.length}`);
  for (const l of list.slice(0, 10)) console.log("  " + l);
  if (list.length > 10) console.log(`  and ${list.length - 10} more`);
}
console.log(`\n${count.size} addresses in ${seen.size} file${seen.size > 1 ? "s" : ""}, ${chosen.length} visited.${problems.size ? "" : " Nothing wrong found."}`);
process.exitCode = problems.size ? 1 : 0;
