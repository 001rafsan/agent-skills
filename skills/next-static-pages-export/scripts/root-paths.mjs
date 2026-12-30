#!/usr/bin/env node
// Finds addresses that start at the root of the domain and break when a site moves into a subfolder. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import path from "node:path";

const HELP = `node root-paths.mjs <folder or file> [more ...]

Links made with next/link and router.push are left out: Next.js adds the prefix there.
Exit code 1 if anything was found.`;
const roots = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!roots.length || process.argv.includes("--help")) { console.log(HELP); process.exit(roots.length || process.argv.includes("--help") ? 0 : 2); }

const Q = "[\"'`]", ROOT = `(\\/(?!\\/)[^"'\`\\s)]*)`, CODE = /\.(tsx?|jsx?|mjs|cjs|mdx?|vue|svelte|astro|html)$/, STYLE = /\.(css|scss|sass|less)$/;
const RULES = [
  ["attribute", new RegExp(`\\b(?:src|srcSet|srcset|poster|data-src)=\\{?${Q}${ROOT}`, "g")],
  ["plain link", new RegExp(`<a\\b[^>]*?\\bhref=\\{?${Q}${ROOT}`, "g")],
  ["head link", new RegExp(`<link\\b[^>]*?\\bhref=\\{?${Q}${ROOT}`, "g")],
  ["form", new RegExp(`<form\\b[^>]*?\\baction=\\{?${Q}${ROOT}`, "g")],
  ["request", new RegExp(`\\b(?:fetch|sendBeacon|EventSource|importScripts)\\(\\s*${Q}${ROOT}`, "g")],
  ["loader", new RegExp(`\\b(?:load|loadAsync|register|useGLTF|useTexture|useLoader|Audio|Worker|setDecoderPath|setTranscoderPath)\\((?:[\\w.]+\\s*,\\s*)?\\s*${Q}${ROOT}`, "g")],
  ["navigation", new RegExp(`(?:location(?:\\.href)?\\s*=\\s*|location\\.(?:assign|replace)\\(\\s*|window\\.open\\(\\s*|(?:push|replace)State\\([^)]*?,\\s*)${Q}${ROOT}`, "g")],
  ["css url", new RegExp(`\\burl\\(\\s*${Q}?${ROOT}`, "g")],
  ["file path", new RegExp(`${Q}(\\/(?!\\/)[\\w@%.\\-/$\\{\\}]*\\.(?:avif|webp|png|jpe?g|gif|svg|ico|mp4|webm|mp3|ogg|wav|glb|gltf|ktx2|hdr|exr|woff2?|ttf|otf|json|pdf|wasm|txt|xml|webmanifest))(?=[?#"'\`])`, "g")],
];

const found = [];
function scan(file) {
  const css = STYLE.test(file); if (!css && !CODE.test(file)) return;
  fs.readFileSync(file, "utf8").split(/\r?\n/).forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    const seen = new Set();
    for (const [kind, rule] of RULES) for (const m of line.matchAll(rule)) {
      const start = m.index + m[0].lastIndexOf(m[1]); if (seen.has(start)) continue; seen.add(start);
      if (kind === "file path" && /(\bimport\b|\bfrom|\brequire\()\s*$/.test(line.slice(0, start - 1))) continue;
      found.push({ file, line: i + 1, kind, text: m[1].slice(0, 90) });
    }
  });
}
function walk(p) {
  const s = fs.statSync(p);
  if (s.isFile()) return scan(p);
  for (const e of fs.readdirSync(p, { withFileTypes: true })) if (!["node_modules", ".next", "out", "dist", "build", ".git"].includes(e.name)) { const q = path.join(p, e.name); if (e.isDirectory()) walk(q); else if (e.isFile()) scan(q); }
}
for (const r of roots) { if (!fs.existsSync(r)) { console.error(`${r} does not exist`); process.exit(2); } walk(r); }

for (const f of found) console.log(`${f.file.split(path.sep).join("/")}:${f.line}  ${f.kind.padEnd(10)}  ${f.text}`);
console.log(found.length ? `\n${found.length} addresses start at the root of the domain. Put your base path in front of each.` : "No hand-written root addresses found.");
process.exit(found.length ? 1 : 0);
