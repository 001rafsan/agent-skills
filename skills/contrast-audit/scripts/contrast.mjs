#!/usr/bin/env node
// Measures WCAG contrast for text/background pairs and suggests the closest colour that passes. Needs Node 18 or newer, no packages.
import { pathToFileURL } from "node:url";

const HELP = `node contrast.mjs "text/background" ["text/background" ...] [options]

  colours: #rgb, #rrggbb, #rrggbbaa, rgb(1 2 3), rgb(1 2 3 / 60%), white, black
  --need 4.5   ratio to reach (4.5 is the default)
  --large      same as --need 3, for large text and icons

Exit code 1 if any pair fails.`;

const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gamma = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

export function parse(text) {
  const t = text.trim().toLowerCase();
  if (t === "white") return [1, 1, 1, 1];
  if (t === "black") return [0, 0, 0, 1];
  let m = t.match(/^#([0-9a-f]{3,8})$/);
  if (m && [3, 4, 6, 8].includes(m[1].length)) {
    const h = m[1].length < 6 ? [...m[1]].map((x) => x + x).join("") : m[1];
    return [0, 2, 4, 6].map((i) => (i < h.length ? parseInt(h.slice(i, i + 2), 16) / 255 : 1));
  }
  m = t.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean), part = (v, full) => (v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v) / full);
    const c = [part(p[0] ?? "", 255), part(p[1] ?? "", 255), part(p[2] ?? "", 255), p[3] === undefined ? 1 : part(p[3], 1)];
    if (p.length >= 3 && c.every(Number.isFinite)) return c;
  }
  throw new Error(`cannot read the colour "${text}"`);
}
export const hex = (rgb) => "#" + rgb.slice(0, 3).map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, "0")).join("");
export const over = (top, below) => [0, 1, 2].map((i) => top[i] * top[3] + below[i] * (1 - top[3])).concat(1);
const light = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
export const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

export function toOklch(rgb) {
  const [r, g, b] = rgb.map(linear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
}
const raw = (L, C, h) => {
  const a = C * Math.cos(h), b = C * Math.sin(h), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
};
/** OKLCH to sRGB. If the screen cannot show the colour, only its chroma is reduced. */
export function toRgb(L, C, h) {
  const fits = (c) => raw(L, c, h).every((v) => v >= -0.0005 && v <= 1.0005);
  let low = 0, high = C;
  if (!fits(C)) { for (let i = 0; i < 24; i++) { const mid = (low + high) / 2; if (fits(mid)) low = mid; else high = mid; } C = low; }
  return raw(L, C, h).map((v) => gamma(Math.min(1, Math.max(0, v))));
}

/** The closest colour of the same hue that reaches the ratio, or null. */
export function nearest(text, back, need) {
  const [L, C, h] = toOklch(text);
  for (let d = 0; d <= 1; d += 0.002) for (const next of [L - d, L + d]) {
    if (next < 0 || next > 1) continue;
    const c = parse(hex(toRgb(next, C, h)));
    if (ratio(c, back) >= need) return c;
  }
  return null;
}

const pairOf = (text) => {
  let depth = 0;
  for (let i = 0; i < text.length; i++) { if (text[i] === "(") depth++; else if (text[i] === ")") depth--; else if (text[i] === "/" && !depth) return [text.slice(0, i), text.slice(i + 1)]; }
  throw new Error(`"${text}" is not a pair. Write "text/background".`);
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = args.indexOf("--need"), need = args.includes("--large") ? 3 : at >= 0 ? Number(args[at + 1]) : 4.5;
  const pairs = args.filter((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1));
  if (args.includes("--help") || !pairs.length || !(need > 1)) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }
  let failed = 0;
  try {
    console.log("text      on        ratio  needs");
    for (const p of pairs) {
      const [t, b] = pairOf(p), back = over(parse(b), [1, 1, 1, 1]), front = over(parse(t), back), r = ratio(front, back), ok = r >= need;
      let line = `${hex(front)}   ${hex(back)}   ${(Math.floor(r * 100) / 100).toFixed(2).padStart(5)}  ${need}  ${ok ? "pass" : "FAIL"}`;
      if (!ok) { failed++; const fix = nearest(front, back, need); line += fix ? `  try ${hex(fix)} (${(Math.floor(ratio(fix, back) * 100) / 100).toFixed(2)})` : "  no shade of this hue passes, change the background"; }
      console.log(line);
    }
  } catch (e) { console.error(e.message); process.exit(2); }
  console.log(`${pairs.length - failed} of ${pairs.length} pass`);
  process.exit(failed ? 1 : 0);
}
