#!/usr/bin/env node
// Groups the installed npm packages by licence, the ones that need a decision first. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import path from "node:path";

const HELP = `node licences.mjs [project folder] [--prod] [--fail]

  --prod   only packages the finished product uses, without development tools
  --fail   exit code 1 if something needs a decision, for CI`;
const args = process.argv.slice(2), root = path.resolve(args.find((a) => !a.startsWith("--")) ?? ".");
if (args.includes("--help")) { console.log(HELP); process.exit(0); }
if (!fs.existsSync(path.join(root, "node_modules"))) { console.error(`No node_modules in ${root}. Install the packages first.`); process.exit(2); }

const read = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };
const found = new Map(); // real folder of the package -> its package.json
function add(dir) {
  let real;
  try { real = fs.realpathSync(dir); } catch { return; }
  if (found.has(real)) return;
  const p = read(path.join(real, "package.json"));
  if (!p?.name || !p.version) return;
  found.set(real, p);
  return real;
}

if (args.includes("--prod")) {
  // Follow the dependencies the way Node looks for them: in this folder, then further up.
  const queue = [[root, read(path.join(root, "package.json")) ?? {}]];
  while (queue.length) {
    const [from, p] = queue.pop();
    for (const name of Object.keys({ ...p.dependencies, ...p.optionalDependencies, ...(from === root ? {} : p.peerDependencies) })) {
      for (let d = from; ; d = path.dirname(d)) {
        const at = path.join(d, "node_modules", name);
        if (fs.existsSync(path.join(at, "package.json"))) { const real = add(at); if (real) queue.push([real, found.get(real)]); break; }
        if (path.dirname(d) === d) break;
      }
    }
  }
} else {
  (function walk(modules) {
    for (const e of fs.readdirSync(modules, { withFileTypes: true })) {
      if (e.name === ".pnpm") { for (const v of fs.readdirSync(path.join(modules, e.name))) { const n = path.join(modules, e.name, v, "node_modules"); if (fs.existsSync(n)) walk(n); } continue; }
      if (e.name.startsWith(".") || e.isFile()) continue;
      const p = path.join(modules, e.name);
      for (const d of e.name.startsWith("@") ? fs.readdirSync(p).map((n) => path.join(p, n)) : [p]) { const real = add(d); if (real && fs.existsSync(path.join(real, "node_modules"))) walk(path.join(real, "node_modules")); }
    }
  })(path.join(root, "node_modules"));
}

const one = (x) => (typeof x === "string" ? x : x?.type ?? "");
const licence = (p) => { const l = p.license ?? p.licenses; return (Array.isArray(l) ? l.map(one).join(" OR ") : one(l)).trim() || "not stated"; };
const EASY = /^(MIT|MIT-0|MIT\*|ISC|BSD|BSD-[23]-Clause|0BSD|Apache-2\.0|Apache 2\.0|CC0-1\.0|Unlicense|Zlib|BlueOak-1\.0\.0|Python-2\.0|WTFPL|Public Domain)$/i;
const SMALL = /^(MPL|LGPL|EPL|CDDL|OFL|CC-BY-\d|CC-BY-SA)/i;
/** 2 = decide before publishing, 1 = small duties, 0 = keep the licence text. "A OR B" lets you pick the easier one. */
const weight = (l) => Math.min(...l.replace(/[()]/g, "").split(/\s+OR\s+/i).map((o) => Math.max(...o.split(/\s+AND\s+/i).map((x) => { const name = x.trim().replace(/\s+WITH\s+.*$/i, ""); return EASY.test(name) ? 0 : SMALL.test(name) ? 1 : 2; }))));

const groups = new Map();
for (const p of found.values()) { const l = licence(p); groups.set(l, [...(groups.get(l) ?? []), `${p.name}@${p.version}`]); }
const list = [...groups].map(([l, items]) => ({ l, items: items.sort(), w: weight(l) })).sort((a, b) => b.items.length - a.items.length);
const TITLE = ["Keep the licence text", "Small duties: share changed files, name the author, or allow replacement", "Decide before publishing: strong copyleft, unusual or not stated"];
for (const w of [2, 1, 0]) {
  const part = list.filter((g) => g.w === w);
  if (part.length) console.log(`\n${TITLE[w]}`);
  for (const g of part) { console.log(`  ${String(g.items.length).padStart(5)}  ${g.l}`); if (w) for (const id of g.items) console.log(`           ${id}`); }
}
const without = [...found.keys()].filter((dir) => !fs.readdirSync(dir).some((n) => /^(licen[cs]e|copying|unlicense|notice)/i.test(n))).length;
console.log(`\n${found.size} packages, ${groups.size} licences. ${without} came without a licence file.`);
console.log("Pictures, fonts, icons, sounds, models and copied code are not covered here. List those by hand.");
process.exit(args.includes("--fail") && list.some((g) => g.w === 2) ? 1 : 0);
