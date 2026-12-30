#!/usr/bin/env node
// Lists heavy pictures with their dimensions, and totals by format and folder. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import path from "node:path";

const HELP = `node weigh.mjs <folder> [--max 200] [--fail] [--all]

  --max 200   limit per picture in KB
  --fail      exit code 1 if a picture is over the limit, for CI
  --all       list every picture over the limit, not only the 30 heaviest`;
const args = process.argv.slice(2), at = args.indexOf("--max"), max = at >= 0 ? Number(args[at + 1]) : 200, root = args.find((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1));
if (args.includes("--help") || !root || !(max > 0)) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }
if (!fs.existsSync(root)) { console.error(`${root} does not exist`); process.exit(2); }

function dimensions(b) {
  if (b.length < 30) return null;
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString("latin1", 0, 3) === "GIF") return [b.readUInt16LE(6), b.readUInt16LE(8)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += m === 0xff ? 1 : m === 0x01 || (m >= 0xd0 && m <= 0xd9) ? 2 : 2 + b.readUInt16BE(i + 2);
    }
    return null;
  }
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >>> 14) & 0x3fff)]; }
    if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  }
  if (b.toString("latin1", 4, 8) === "ftyp") { let w = 0, h = 0; for (let i = b.indexOf("ispe"); i > 0 && i + 16 <= b.length; i = b.indexOf("ispe", i + 4)) { const x = b.readUInt32BE(i + 8), y = b.readUInt32BE(i + 12); if (x * y > w * h) [w, h] = [x, y]; } if (w) return [w, h]; }
  return null;
}

const list = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".git"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else { const m = /\.(png|jpe?g|webp|avif|gif|svg)$/i.exec(e.name); if (m) list.push({ p, size: fs.statSync(p).size, format: m[1].toLowerCase().replace("jpeg", "jpg") }); }
  }
})(root);
if (!list.length) { console.log("No pictures found."); process.exit(0); }

const kb = (n) => (n / 1024).toFixed(0).padStart(7) + " KB", show = (p) => path.relative(root, p).split(path.sep).join("/");
const heavy = list.filter((x) => x.size > max * 1024).sort((a, b) => b.size - a.size), shown = args.includes("--all") ? heavy : heavy.slice(0, 30);
if (heavy.length) console.log(`Over ${max} KB: ${heavy.length} of ${list.length}`);
for (const x of shown) { const d = x.format === "svg" ? null : dimensions(fs.readFileSync(x.p)); console.log(`${kb(x.size)}  ${(d ? d.join(" x ") : "").padEnd(12)}  ${show(x.p)}`); }
if (shown.length < heavy.length) console.log(`          and ${heavy.length - shown.length} more, see --all`);
const total = (key) => { const m = new Map(); for (const x of list) { const k = key(x), t = m.get(k) ?? [0, 0]; t[0]++; t[1] += x.size; m.set(k, t); } return [...m].sort((a, b) => b[1][1] - a[1][1]); };
console.log("\nBy format"); for (const [k, [n, s]] of total((x) => x.format)) console.log(`${kb(s)}  ${String(n).padStart(5)}  ${k}`);
console.log("\nBy folder"); for (const [k, [n, s]] of total((x) => show(x.p).split("/").slice(0, -1).slice(0, 2).join("/") || ".").slice(0, 15)) console.log(`${kb(s)}  ${String(n).padStart(5)}  ${k}`);
console.log(`\n${list.length} pictures, ${(list.reduce((a, x) => a + x.size, 0) / 1048576).toFixed(1)} MB. ${heavy.length ? `${heavy.length} over the limit.` : `All under ${max} KB.`}`);
process.exit(heavy.length && args.includes("--fail") ? 1 : 0);
