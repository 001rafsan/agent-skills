#!/usr/bin/env node
// Tests dice and shuffles with a chi-square test. Needs Node 18 or newer, no packages.
import path from "node:path";
import { pathToFileURL } from "node:url";

const HELP = `node fairness.mjs [--seed 1] [--file my.mjs]

Without --file: shows that the usual wrong methods fail and the right ones pass.
With --file: tests your own functions. The file exports one or both of
  export function roll(rand)            returns 1 to 6
  export function shuffle(list, rand)   returns a new, shuffled list
rand() returns a number from 0 up to, but not including, 1.`;
const args = process.argv.slice(2), value = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : args[i + 1]; };
if (args.includes("--help")) { console.log(HELP); process.exit(0); }
const seed = Number(value("--seed") ?? 1); if (!Number.isInteger(seed)) { console.error("--seed needs a whole number"); process.exit(2); }

/** Small generator that gives the same numbers for the same seed (xoshiro128**, seeded with splitmix32). */
function generator(n) {
  let a = n >>> 0;
  const mix = () => { a = (a + 0x9e3779b9) >>> 0; let t = a ^ (a >>> 16); t = Math.imul(t, 0x21f0aaad); t ^= t >>> 15; t = Math.imul(t, 0x735a2d97); return (t ^ (t >>> 15)) >>> 0; };
  const s = [mix(), mix(), mix(), mix()], turn = (x, k) => (x << k) | (x >>> (32 - k));
  return () => { const r = Math.imul(turn(Math.imul(s[1], 5), 7), 9) >>> 0, t = s[1] << 9; s[2] ^= s[0]; s[3] ^= s[1]; s[1] ^= s[2]; s[0] ^= s[3]; s[2] ^= t; s[3] = turn(s[3], 11); return r / 4294967296; };
}
// Limits at the 1% level for 5 and 23 degrees of freedom.
const LIMIT = { 6: 15.086, 24: 41.638 }, ROLLS = 600000, DECKS = 240000;
const chi = (counts, n) => { const e = n / counts.length; return counts.reduce((sum, c) => sum + (c - e) ** 2 / e, 0); };

function testRoll(roll, rand) {
  const counts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < ROLLS; i++) { const v = roll(rand); if (!(v >= 1 && v <= 6 && Number.isInteger(v))) throw new Error(`the die returned ${v}`); counts[v - 1]++; }
  return { x: chi(counts, ROLLS), limit: LIMIT[6], detail: counts.map((c) => ((c / ROLLS) * 100).toFixed(2) + "%").join(" ") };
}
function testShuffle(shuffle, rand) {
  const counts = new Map(); // 4 cards have 24 orders, each should come up 10,000 times
  for (let i = 0; i < DECKS; i++) { const r = shuffle([0, 1, 2, 3], rand), k = r.join(""); if (r.length !== 4 || new Set(r).size !== 4) throw new Error(`the shuffle lost a card: ${k}`); counts.set(k, (counts.get(k) ?? 0) + 1); }
  const all = [...counts.values(), ...Array(24 - counts.size).fill(0)];
  return { x: chi(all, DECKS), limit: LIMIT[24], detail: `rarest order ${Math.min(...all)}, commonest ${Math.max(...all)}, fair would be ${DECKS / 24}` };
}
const line = (name, r) => { const ok = r.x <= r.limit; console.log(`${ok ? "pass" : "FAIL"}  ${name.padEnd(34)} chi-square ${r.x.toFixed(1).padStart(9)}  limit ${r.limit}\n      ${r.detail}`); return ok; };

const rand = generator(seed); let good = true;
if (value("--file")) {
  const mine = await import(pathToFileURL(path.resolve(value("--file"))).href);
  if (!mine.roll && !mine.shuffle) { console.error("The file exports neither roll nor shuffle."); process.exit(2); }
  if (mine.roll) good = line("your die", testRoll(mine.roll, rand)) && good;
  if (mine.shuffle) good = line("your shuffle", testShuffle(mine.shuffle, rand)) && good;
  if (!good) console.log("\nOne failure in a hundred is chance. Run again with another --seed; two in a row are a bug.");
} else {
  const byte = (r) => Math.floor(r() * 256), swap = (a, i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
  console.log("Wrong methods, these should fail:\n");
  good = !line("Math.round for a die", testRoll((r) => 1 + Math.round(r() * 5), rand)) && good;
  good = !line("random byte % 6", testRoll((r) => 1 + (byte(r) % 6), rand)) && good;
  good = !line("sort with a random comparison", testShuffle((l, r) => l.slice().sort(() => r() - 0.5), rand)) && good;
  good = !line("swap with any position", testShuffle((l, r) => { const a = l.slice(); for (let i = 0; i < 4; i++) swap(a, i, Math.floor(r() * 4)); return a; }, rand)) && good;
  console.log("\nRight methods, these should pass:\n");
  good = line("Math.floor for a die", testRoll((r) => 1 + Math.floor(r() * 6), rand)) && good;
  good = line("random byte, 252 and above dropped", testRoll((r) => { let b; do b = byte(r); while (b >= 252); return 1 + (b % 6); }, rand)) && good;
  good = line("Fisher-Yates shuffle", testShuffle((l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) swap(a, i, Math.floor(r() * (i + 1))); return a; }, rand)) && good;
}
process.exit(good ? 0 : 1);
