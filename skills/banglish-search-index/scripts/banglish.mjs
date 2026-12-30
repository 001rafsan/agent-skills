#!/usr/bin/env node
// Shows sound keys and tries out searches. The logic is in key.mjs, copy that file into your project. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import { build, key, search } from "./key.mjs";

const HELP = `node banglish.mjs <word> [more words]          prints the key of each word and which ones match
node banglish.mjs --in names.txt <query> [...]  searches a list, one entry per line, other names after "|"`;
const args = process.argv.slice(2), at = args.indexOf("--in"), words = args.filter((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1));
if (args.includes("--help") || !words.length) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }

if (at >= 0) {
  const HOW = ["same text", "start of a word", "same sound", "sound starts the same", "one letter different"];
  const list = build(fs.readFileSync(args[at + 1], "utf8").split(/\r?\n/).filter((l) => l.trim()).map((l) => ({ item: l, names: l.split("|").map((x) => x.trim()) })));
  for (const w of words) { console.log(`\n${w} (${key(w)})`); const hits = search(w, list, 8); for (const h of hits) console.log(`  ${h.item}   ${HOW[h.rank]}`); if (!hits.length) console.log("  nothing found"); }
} else {
  const groups = new Map(); for (const w of words) { const k = key(w); console.log(`${w}  ->  ${k || "(no key)"}`); groups.set(k, [...(groups.get(k) ?? []), w]); }
  const same = [...groups.values()].filter((g) => g.length > 1); console.log(same.length ? "\nMatch each other:\n" + same.map((g) => "  " + g.join(" = ")).join("\n") : "\nNone of these match each other.");
}
