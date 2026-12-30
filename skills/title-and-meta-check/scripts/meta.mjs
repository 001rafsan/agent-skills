#!/usr/bin/env node
// Checks titles, descriptions, headings and share data of every HTML file in a built site. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import path from "node:path";

const HELP = `node meta.mjs <built folder> [--all]

  --all   list every page for each problem, not only the first five

Exit code 1 if a title is missing or used twice, or a page has no language or not exactly one h1.`;
const args = process.argv.slice(2), root = args.find((a) => !a.startsWith("--")), all = args.includes("--all");
if (args.includes("--help") || !root) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }
if (!fs.existsSync(root)) { console.error(`${root} does not exist`); process.exit(2); }

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!["node_modules", ".git"].includes(e.name)) walk(p); }
    else if (/\.html?$/i.test(e.name)) files.push(p);
  }
})(root);
if (!files.length) { console.error("No HTML files here. Build the site first."); process.exit(2); }

const CODES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…" };
const entity = (m, c) => (c[0] === "#" ? String.fromCodePoint(/^#x/i.test(c) ? parseInt(c.slice(2), 16) : Number(c.slice(1))) : CODES[c.toLowerCase()] ?? m);
const text = (s) => s.replace(/<[^>]*>/g, "").replace(/&(#x?[0-9a-f]+|\w+);/gi, entity).replace(/\s+/g, " ").trim();
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i")); return m ? text(m[1] ?? m[2] ?? m[3] ?? "") : undefined; };
// Length as people see it: an accent or a Bangla vowel sign does not count as a letter of its own.
const letters = new Intl.Segmenter(undefined, { granularity: "grapheme" }), length = (s) => [...letters.segment(s)].length;

const problems = new Map(), titles = new Map(), descriptions = new Map();
const note = (kind, page, extra = "") => { if (!problems.has(kind)) problems.set(kind, []); problems.get(kind).push(extra ? `${page}  ${extra}` : page); };
const collect = (map, value, page) => map.set(value, [...(map.get(value) ?? []), page]);
let hidden = 0, counted = 0;

for (const f of files) {
  const page = "/" + path.relative(root, f).split(path.sep).join("/").replace(/(^|\/)index\.html?$/, "$1");
  const html = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1\s*>/gi, "");
  if (/<meta[^>]+http-equiv\s*=\s*["']?refresh/i.test(html)) continue; // a page that only forwards
  counted++;
  const notFound = /(^|\/)(404|_not-found)(\.html?|\/)?$/.test(page);
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const meta = (name) => { const t = metas.find((x) => (attr(x, "name") ?? attr(x, "property") ?? "").toLowerCase() === name); return t && attr(t, "content"); };
  const head = html.match(/<head\b[\s\S]*?<\/head>/i)?.[0] ?? html, title = text(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).find((l) => attr(l, "rel")?.toLowerCase() === "canonical");
  const h1 = [...html.matchAll(/<h1\b/gi)].length, description = meta("description"), image = meta("og:image");

  if (/noindex/i.test(meta("robots") ?? "")) { hidden++; note("Set to noindex, search engines will not show them", page); }
  if (!attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang")) note("No language on <html>", page);
  if (h1 !== 1) note("Not exactly one h1", page, `(${h1})`);
  if (!title) note("Title missing", page);
  if (notFound) continue;
  if (title) { collect(titles, title, page); if (length(title) > 60) note("Title over 60 characters, the end may be cut off", page, `(${length(title)}) ${title}`); }
  if (!description) note("Description missing", page);
  else { collect(descriptions, description, page); if (length(description) > 160) note("Description over 160 characters", page, `(${length(description)})`); }
  if (!canonical) note("Canonical missing", page);
  else if (!/^https?:/i.test(attr(canonical, "href") ?? "")) note("Canonical is not a full address", page, attr(canonical, "href"));
  if (!image) note("Share image (og:image) missing", page);
  else if (!/^https?:/i.test(image)) note("Share image is not a full address", page, image);
}
const repeated = (map, kind, max) => { for (const [value, pages] of map) if (pages.length > 1) note(kind, `"${value.slice(0, max)}"`, `${pages.length} pages: ${pages.slice(0, 4).join(" ")}`); };
repeated(titles, "Same title on several pages", 90);
repeated(descriptions, "Same description on several pages", 70);

const SERIOUS = ["Title missing", "Same title on several pages", "No language on <html>", "Not exactly one h1"], serious = (k) => SERIOUS.includes(k);
for (const [kind, list] of [...problems].sort(([a], [b]) => serious(b) - serious(a))) {
  console.log(`\n${serious(kind) ? "FIX  " : "look "} ${kind}: ${list.length}`);
  for (const l of all ? list : list.slice(0, 5)) console.log(`        ${l}`);
  if (!all && list.length > 5) console.log(`        and ${list.length - 5} more`);
}
console.log(`\n${counted} pages checked, ${titles.size} different titles, ${descriptions.size} different descriptions, ${hidden} set to noindex.`);
process.exit([...problems.keys()].some(serious) ? 1 : 0);
