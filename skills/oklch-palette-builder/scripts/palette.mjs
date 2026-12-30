#!/usr/bin/env node
// Turns one brand colour into an even 11-step ramp in OKLCH. Needs Node 18 or newer, no packages.
const HELP = `node palette.mjs "#6d28d9" [--name brand] [--grey]

  --name brand   name of the CSS variables
  --grey         also print a neutral ramp tinted with the brand hue`;

const args = process.argv.slice(2), at = args.indexOf("--name"), name = at >= 0 ? args[at + 1] : "brand";
const input = args.find((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1));
const digits = input?.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
if (args.includes("--help") || !digits || !name) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }

const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), gamma = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const full = digits.length === 3 ? [...digits].map((x) => x + x).join("") : digits, rgb = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
const hex = (c) => "#" + c.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const light = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b), ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const oklch = ([R, G, B]) => {
  const [r, g, b] = [R, G, B].map(linear), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(x, y), (Math.atan2(y, x) * 180 / Math.PI + 360) % 360];
};
const raw = (L, C, H) => {
  const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
};
/** Largest chroma up to C that a normal screen can show at this lightness and hue. */
const fit = (L, C, H) => {
  const ok = (c) => raw(L, c, H).every((v) => v >= -0.0005 && v <= 1.0005);
  if (ok(C)) return C;
  let low = 0, high = C;
  for (let i = 0; i < 24; i++) { const mid = (low + high) / 2; if (ok(mid)) low = mid; else high = mid; }
  return low;
};

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], IDEAL = [0.975, 0.945, 0.89, 0.815, 0.72, 0.625, 0.545, 0.47, 0.4, 0.33, 0.245];
const [bL, bC, bH] = oklch(rgb), home = IDEAL.reduce((best, l, i) => (Math.abs(l - bL) < Math.abs(IDEAL[best] - bL) ? i : best), 0);
const WHITE = [1, 1, 1], INK = [10 / 255, 10 / 255, 10 / 255], f = (n, d) => Number(n.toFixed(d));

function ramp(label, chroma, exact) {
  const top = Math.max(IDEAL[0], bL), end = Math.min(IDEAL.at(-1), bL), rows = [];
  STEPS.forEach((step, i) => {
    // Keep the brand colour exactly on its own step and spread the others evenly to both sides of it.
    const share = i < home ? (IDEAL[i] - IDEAL[home]) / (IDEAL[0] - IDEAL[home]) : i > home ? (IDEAL[home] - IDEAL[i]) / (IDEAL[home] - IDEAL.at(-1)) : 0;
    const L = !exact ? IDEAL[i] : i < home ? bL + share * (top - bL) : i > home ? bL - share * (bL - end) : bL;
    // Less chroma towards both ends: pale steps turn neon otherwise, dark ones muddy.
    const taper = i < home ? 1 - share * 0.9 : 1 - share * 0.6, C = fit(L, exact ? chroma * taper : chroma, bH), c = exact && i === home ? rgb : raw(L, C, bH).map((v) => gamma(Math.min(1, Math.max(0, v))));
    rows.push({ step, L, C, c, white: ratio(c, WHITE), ink: ratio(c, INK) });
  });
  for (const r of rows) console.log(`  --${label}-${r.step}: oklch(${f(r.L, 3)} ${f(r.C, 3)} ${f(bH, 1)});`.padEnd(46 + label.length) + `/* ${hex(r.c)}  white ${r.white.toFixed(2).padStart(5)}  near-black ${r.ink.toFixed(2).padStart(5)} */`);
  return rows;
}

console.log(`/* ${hex(rgb)} is oklch(${f(bL, 3)} ${f(bC, 3)} ${f(bH, 1)}) and lands on step ${STEPS[home]} */\n:root {`);
const rows = ramp(name, bC, true);
if (args.includes("--grey")) { console.log(""); ramp("neutral", 0.01, false); }
console.log("}");
const button = rows.find((r) => r.white >= 4.5), dark = rows.findLast((r) => r.ink >= 4.5);
console.log(`/* white text needs step ${button?.step ?? "none"} or darker, near-black text needs step ${dark?.step ?? "none"} or lighter */`);
