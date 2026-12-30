#!/usr/bin/env node
// Describes a spring and converts it to a CSS linear() easing. Needs Node 18 or newer, no packages.
import { pathToFileURL } from "node:url";

const HELP = `node spring.mjs <stiffness> <damping> [mass] [--velocity 0]

  node spring.mjs 300 32
  --velocity v   speed at release, in distances per second (1 = the whole way in one second)`;

/** Position of the spring at t seconds. Starts at 0 and comes to rest at 1. */
export function spring(k, c, m = 1, v = 0) {
  const w = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m));
  if (z < 1) { const d = w * Math.sqrt(1 - z * z), b = (z * w - v) / d; return { w, z, at: (t) => 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + b * Math.sin(d * t)) }; }
  if (Math.abs(z - 1) < 1e-9) return { w, z, at: (t) => 1 - Math.exp(-w * t) * (1 + (w - v) * t) };
  const r = w * Math.sqrt(z * z - 1), p = -z * w + r, q = -z * w - r, B = (p + v) / (p - q), A = 1 - B; // A + B = 1, pA + qB = -v
  return { w, z, at: (t) => 1 - (A * Math.exp(p * t) + B * Math.exp(q * t)) };
}

/** Time after which the spring stays within 0.5% of its goal, and how far it went past it. */
export function measure(s) {
  const step = 0.0005, end = Math.min(20, 12 / (s.w * Math.min(s.z, 1) * (s.z > 1 ? s.z - Math.sqrt(s.z * s.z - 1) : 1)));
  let settle = 0, peak = 0;
  for (let t = 0; t <= end; t += step) { const x = s.at(t); if (Math.abs(1 - x) > 0.005) settle = t + step; if (x > peak) peak = x; }
  return { settle, overshoot: Math.max(0, peak - 1) };
}

/** Few points, close to the curve: keep a point only where a straight line would be more than 0.3% off. */
export function easing(s, seconds) {
  const n = 400, rest = 1 - s.at(seconds), pts = Array.from({ length: n + 1 }, (_, i) => [i / n, s.at((i / n) * seconds) + rest * (i / n) ** 4]), keep = new Set([0, n]); // the last 0.5% is spread out, so the end does not jump
  const split = (a, b) => {
    let far = 0, where = -1;
    for (let i = a + 1; i < b; i++) { const y = pts[a][1] + ((pts[b][1] - pts[a][1]) * (i - a)) / (b - a), d = Math.abs(y - pts[i][1]); if (d > far) { far = d; where = i; } }
    if (far > 0.003) { keep.add(where); split(a, where); split(where, b); }
  };
  split(0, n);
  const list = [...keep].sort((a, b) => a - b).map((i) => (i === 0 ? "0" : i === n ? "1" : `${Number(pts[i][1].toFixed(3))} ${Number((pts[i][0] * 100).toFixed(1))}%`));
  return `linear(${list.join(", ")})`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = args.indexOf("--velocity"), v = at >= 0 ? Number(args[at + 1]) : 0;
  const [k, c, m = 1] = args.filter((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1)).map(Number);
  if (args.includes("--help") || !(k > 0) || !(c > 0) || !(m > 0) || !Number.isFinite(v)) { console.log(HELP); process.exit(args.includes("--help") ? 0 : 2); }
  const s = spring(k, c, m, v), { settle, overshoot } = measure(s), ms = Math.ceil((settle * 1000) / 10) * 10;
  console.log(`damping ratio  ${s.z.toFixed(2)}  ${s.z < 0.5 ? "very bouncy" : s.z < 0.8 ? "bounces" : s.z < 1 ? "arrives with hardly any bounce" : s.z < 1.2 ? "no bounce" : "crawls, lower the damping"}`);
  console.log(`overshoot      ${(overshoot * 100).toFixed(1)}%`);
  console.log(`settles in     ${ms} ms  (stays within 0.5% of the goal)`);
  console.log(`same feel at other speeds: damping = ${(2 * s.z * Math.sqrt(m)).toFixed(2)} x sqrt(stiffness)`);
  console.log(`\ntransition: transform ${ms}ms ${easing(s, ms / 1000)};`);
}
