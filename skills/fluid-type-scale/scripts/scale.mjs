#!/usr/bin/env node
// Prints a fluid type scale as CSS variables. Needs Node 18 or newer, no packages.
const HELP = `node scale.mjs [options]

  --min 16         body size in px on the small screen
  --max 18         body size in px on the large screen
  --ratio-min 1.2  step ratio on the small screen
  --ratio-max 1.3  step ratio on the large screen
  --up 5           steps above the body size
  --down 1         steps below the body size
  --from 360       width of the small screen in px
  --to 1280        width of the large screen in px
  --name step      name of the variables`;

const args = process.argv.slice(2);
if (args.includes("--help")) { console.log(HELP); process.exit(0); }
const stop = (why) => { console.error(why + "\n\n" + HELP); process.exit(2); };
const option = (name, fallback) => {
  const i = args.indexOf("--" + name);
  if (i < 0) return fallback;
  const value = args[i + 1];
  if (typeof fallback === "string") return value || stop(`--${name} needs a value`);
  const n = Number(value);
  return value !== undefined && Number.isFinite(n) ? n : stop(`--${name} needs a number`);
};

const min = option("min", 16), max = option("max", 18), ratioMin = option("ratio-min", 1.2), ratioMax = option("ratio-max", 1.3);
const up = option("up", 5), down = option("down", 1), from = option("from", 360), to = option("to", 1280), name = option("name", "step");
if (to <= from) stop("--to must be larger than --from");
if (min <= 0 || max <= 0 || ratioMin <= 0 || ratioMax <= 0) stop("sizes and ratios must be positive");

const round = (n, digits = 4) => Number(n.toFixed(digits));
const lines = [], notes = [];
for (let i = -down; i <= up; i++) {
  const small = min * ratioMin ** i, large = max * ratioMax ** i;
  const slope = (large - small) / (to - from), start = (small - slope * from) / 16;
  const low = Math.min(small, large), high = Math.max(small, large);
  const middle = slope === 0 ? `${round(start)}rem` : `${round(start)}rem ${slope < 0 ? "-" : "+"} ${round(Math.abs(slope) * 100)}vw`;
  lines.push([`--${name}-${i}: clamp(${round(low / 16)}rem, ${middle}, ${round(high / 16)}rem);`, `${round(small, 1)} px at ${from}, ${round(large, 1)} px at ${to}`]);
  if (low < 12) notes.push(`step ${i} is only ${round(low, 1)} px at its smallest. Keep text at 12 px or more.`);
  if (high > low * 2.5) notes.push(`step ${i} grows ${round(high / low, 2)} times. Above 2.5, zooming to 200% may no longer double the text.`);
  if (start <= 0) notes.push(`step ${i} has no rem part left, so browser zoom hardly affects it. Bring the two ratios closer together.`);
}
const width = Math.max(...lines.map(([css]) => css.length));
console.log(":root {\n" + lines.map(([css, px]) => `  ${css.padEnd(width)}  /* ${px} */`).join("\n") + "\n}");
for (const note of notes) console.log("note: " + note);
