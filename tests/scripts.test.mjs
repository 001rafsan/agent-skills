// Runs every script that comes with a skill against answers that are known. node --test tests/scripts.test.mjs
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const SKILLS = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "skills"), TMP = fs.mkdtempSync(path.join(os.tmpdir(), "skills-"));
after(() => fs.rmSync(TMP, { recursive: true, force: true }));
const PYTHON = ["python3", "python"].find((p) => /^Python 3/.test(spawnSync(p, ["--version"], { encoding: "utf8" }).stdout ?? ""));
const script = (skill, file) => path.join(SKILLS, skill, "scripts", file);
const run = (skill, file, args = [], cwd = TMP) => { const r = spawnSync(file.endsWith(".py") ? PYTHON : process.execPath, [script(skill, file), ...args], { cwd, encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const write = (name, data) => { const p = path.join(TMP, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); return p; };

test("there are 100 skills, all in good form and all in the list", () => {
  const r = run("agent-skill-writer", "check.py", [SKILLS]);
  assert.equal(r.code, 0, r.out); assert.match(r.out, /^100 skills checked, 0 with errors, 0 with warnings\.\s*$/);
  const list = JSON.parse(fs.readFileSync(path.join(SKILLS, "..", "skills.json"), "utf8")).categories.flatMap((c) => c.skills.map((s) => s.name));
  assert.deepEqual([...list].sort(), fs.readdirSync(SKILLS).sort());
});

test("agent-skill-writer finds broken skills", () => {
  write("bad/one/SKILL.md", "---\nname: two\ndescription: Helps: a lot\n---\nx"); write("bad/three/SKILL.md", '---\nname: three\ndescription: "Does a thing for people who need it done quickly. Use when it is needed."\n---\n\n# T\n\nSee `scripts/missing.mjs`.\n\na\n\nb\n\nc\n');
  const r = run("agent-skill-writer", "check.py", ["bad"]);
  assert.equal(r.code, 1); assert.match(r.out, /one: description needs quotes/); assert.match(r.out, /three: scripts\/missing\.mjs is mentioned but does not exist/);
});

test("fluid-type-scale", () => {
  const r = run("fluid-type-scale", "scale.mjs", ["--min", "16", "--max", "18", "--ratio-min", "1.2", "--ratio-max", "1.3", "--up", "5", "--down", "1"]);
  assert.equal(r.code, 0); assert.match(r.out, /--step-0: clamp\(1rem, 0\.9511rem \+ 0\.2174vw, 1\.125rem\);/); assert.equal(r.out.match(/--step-/g).length, 7);
  assert.equal(run("fluid-type-scale", "scale.mjs", ["--min", "x"]).code, 2);
});

test("contrast-audit measures, and what it suggests really passes", () => {
  const r = run("contrast-audit", "contrast.mjs", ["#767676/#ffffff", "black/white", "#9ca3af/#f8fafc", "#facc15/#ffffff"]);
  assert.equal(r.code, 1); assert.match(r.out, /#767676 +#ffffff +4\.54 .*pass/); assert.match(r.out, /#000000 +#ffffff +21\.00 .*pass/);
  const tips = [...r.out.matchAll(/(#\w{6}) +\S+ +4\.5 +FAIL +try (#\w{6})/g)].map((m) => `${m[2]}/${m[1]}`);
  assert.equal(tips.length, 2); assert.equal(run("contrast-audit", "contrast.mjs", tips).code, 0);
});

test("oklch-palette-builder keeps the brand colour", () => {
  for (const c of ["#6d28d9", "#facc15", "#0f7f92", "#000000", "#ffffff"]) { const r = run("oklch-palette-builder", "palette.mjs", [c]); assert.equal(r.code, 0); assert.equal(r.out.match(/--brand-\d+:/g).length, 11); assert.ok(r.out.split(":root")[1].includes(c), c); assert.doesNotMatch(r.out, /NaN/); }
});

test("spring-motion-tuning", () => {
  const firm = run("spring-motion-tuning", "spring.mjs", ["300", "32"]).out;
  assert.match(firm, /damping ratio +0\.92/); assert.match(firm, /settles in +350 ms/); assert.match(firm, /linear\(0, .*, 1\);/);
  assert.match(run("spring-motion-tuning", "spring.mjs", ["100", "20"]).out, /damping ratio +1\.00[\s\S]*overshoot +0\.0%/);
  assert.match(run("spring-motion-tuning", "spring.mjs", ["180", "12"]).out, /overshoot +20\.8%/);
});

test("glb-budget counts a mesh as often as it is drawn", () => {
  const json = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [0, 1] }], nodes: [{ mesh: 0, children: [2] }, { mesh: 0 }, { mesh: 0 }], meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1, material: 0 }] }], materials: [{}], accessors: [{ count: 4, componentType: 5126, type: "VEC3" }, { count: 6, componentType: 5123, type: "SCALAR" }] };
  let text = JSON.stringify(json); while (text.length % 4) text += " ";
  const b = Buffer.alloc(20 + text.length); b.write("glTF"); b.writeUInt32LE(2, 4); b.writeUInt32LE(b.length, 8); b.writeUInt32LE(text.length, 12); b.write("JSON", 16); b.write(text, 20); write("m.glb", b);
  const r = run("glb-budget", "glb.mjs", ["m.glb"]); assert.equal(r.code, 0, r.out); assert.match(r.out, /triangles +6\n +draw calls +3\n +materials +1/);
  write("no.glb", "hello, this is not a model"); assert.equal(run("glb-budget", "glb.mjs", ["no.glb"]).code, 2);
});

test("next-static-pages-export", () => {
  write("app/page.tsx", 'const a = <><Link href="/shop">x</Link><img src="/logo.svg" /><img src="//cdn.example.com/x.png" /></>;\nfetch("/api/x"); router.push("/shop");\n'); write("app/a.css", ".a { background: url(/bg.webp); }\n.b { background: url(../bg.webp); }\n");
  const r = run("next-static-pages-export", "root-paths.mjs", ["app"]); assert.equal(r.code, 1); assert.match(r.out, /\n3 addresses start at the root/); for (const x of ["/logo.svg", "/api/x", "/bg.webp"]) assert.ok(r.out.includes(x));
  write("clean/page.tsx", "const a = <img src={`${base}/logo.svg`} />;\n"); assert.equal(run("next-static-pages-export", "root-paths.mjs", ["clean"]).code, 0);
});

test("image-weight-budget", () => {
  const png = Buffer.alloc(300 * 1024); png.writeUInt32BE(0x89504e47, 0); png.writeUInt32BE(1600, 16); png.writeUInt32BE(900, 20); write("pics/big.png", png); write("pics/s/small.svg", "<svg/>");
  const r = run("image-weight-budget", "weigh.mjs", ["pics", "--max", "200", "--fail"]); assert.equal(r.code, 1); assert.match(r.out, /300 KB +1600 x 900 +big\.png/); assert.match(r.out, /2 pictures/);
  assert.equal(run("image-weight-budget", "weigh.mjs", ["pics", "--max", "400", "--fail"]).code, 0);
});

test("secret-sweep finds a key, also in old commits, and never prints it", () => {
  const key = "AK" + "IA" + "Q7ZP3MX9LD2RTW5B", dir = path.join(TMP, "leak"), git = (...a) => spawnSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", ...a], { cwd: dir, encoding: "utf8" });
  write("leak/a.js", `const k = "${key}";\nconst ok = process.env.API_KEY;\n`); git("init", "-q");
  const now = run("secret-sweep", "sweep.py", ["."], dir); assert.equal(now.code, 1); assert.match(now.out, /KEY +a\.js:1 +AWS access key/); assert.ok(!now.out.includes(key));
  git("add", "-A"); git("commit", "-qm", "one"); fs.writeFileSync(path.join(dir, "a.js"), "export {};\n"); git("commit", "-qam", "two");
  assert.equal(run("secret-sweep", "sweep.py", ["."], dir).code, 0);
  const old = run("secret-sweep", "sweep.py", [".", "--history"], dir); assert.equal(old.code, 1); assert.match(old.out, /KEY +commit \w+ +a\.js/); assert.ok(!old.out.includes(key));
});

test("fair-dice-and-shuffle", () => {
  const r = run("fair-dice-and-shuffle", "fairness.mjs"); assert.equal(r.code, 0, r.out); assert.equal(r.out.match(/^FAIL/gm).length, 4); assert.equal(r.out.match(/^pass/gm).length, 3);
  write("biased.mjs", "export const roll = (rand) => Math.min(6, 1 + Math.floor(rand() * 6.05));\n"); assert.equal(run("fair-dice-and-shuffle", "fairness.mjs", ["--file", "biased.mjs"]).code, 1);
});

test("banglish-search-index", async () => {
  const { key, build, search } = await import("../skills/banglish-search-index/scripts/key.mjs");
  for (const [a, b] of [["jor", "জ্বর"], ["jhor", "জ্বর"], ["joor", "জ্বর"], ["osudh", "ওষুধ"], ["napa 500", "নাপা ৫০০"], ["matha betha", "মাথা ব্যথা"], ["chattogram", "চট্টগ্রাম"], ["biswas", "বিশ্বাস"], ["pokkho", "পক্ষ"], ["mymensingh", "ময়মনসিংহ"], ["vaccine", "ভ্যাকসিন"], ["dhaka", "ঢাকা"]]) assert.equal(key(a), key(b), `${a} and ${b}`);
  assert.notEqual(key("napa"), key("maxpro"));
  const list = build([{ item: 1, names: ["Napa", "নাপা"] }, { item: 2, names: ["Seclo 20", "সেকলো"] }, { item: 3, names: ["জ্বর ও ব্যথা", "fever"] }]);
  assert.equal(search("জ্বর", list)[0].item, 3); assert.equal(search("jhor", list)[0].item, 3); assert.equal(search("seklo", list)[0].item, 2); assert.deepEqual(search("", list), []);
});

test("title-and-meta-check", () => {
  const page = (title, body = "<h1>x</h1>") => `<!doctype html><html lang="en"><head><title>${title}</title><meta name="description" content="${title} text"><link rel="canonical" href="https://a.example/"><meta property="og:image" content="https://a.example/x.jpg"></head><body><svg><title>icon</title></svg>${body}</body></html>`;
  write("ok/index.html", page("Home &amp; away")); write("ok/b/index.html", page("Other")); const good = run("title-and-meta-check", "meta.mjs", ["ok"]); assert.equal(good.code, 0, good.out); assert.match(good.out, /2 pages checked, 2 different titles/);
  write("dup/index.html", page("Same")); write("dup/b.html", page("Same", "<p>no heading</p>")); const r = run("title-and-meta-check", "meta.mjs", ["dup"]); assert.equal(r.code, 1); assert.match(r.out, /Same title on several pages: 1/); assert.match(r.out, /Not exactly one h1: 1/);
});

test("sitemap-health", async () => {
  let base; const page = (extra = "") => `<html><head>${extra}</head><body></body></html>`;
  const server = http.createServer((q, r) => { const send = (s, b, h = {}) => { r.writeHead(s, { "content-type": "text/html", ...h }); r.end(b); }, map = (...u) => `<urlset>${u.map((x) => `<url><loc>${base}${x}</loc></url>`).join("")}</urlset>`; ({ "/good.xml": () => send(200, map("/a")), "/bad.xml": () => send(200, map("/a", "/a", "/moved", "/gone", "/hidden")), "/a": () => send(200, page(`<link rel="canonical" href="${base}/a">`)), "/moved": () => send(301, "", { location: "/a" }), "/hidden": () => send(200, page('<meta name="robots" content="noindex">')) }[q.url] ?? (() => send(404, page())))(); });
  await new Promise((done) => server.listen(0, "127.0.0.1", done)); base = `http://127.0.0.1:${server.address().port}`;
  const go = (file) => new Promise((done) => { const c = spawn(process.execPath, [script("sitemap-health", "sitemap.mjs"), base + file]); let out = ""; c.stdout.on("data", (d) => (out += d)); c.on("close", (code) => done({ code, out })); });
  const good = await go("/good.xml"), bad = await go("/bad.xml"); server.close();
  assert.equal(good.code, 0, good.out); assert.equal(bad.code, 1); for (const x of ["Listed more than once: 1", "Redirected, list the target instead: 1", "Answer 404: 1", "Set to noindex: 1"]) assert.ok(bad.out.includes(x), x);
});

test("licence-and-credits-check", () => {
  const add = (name, licence) => write(`shop/node_modules/${name}/package.json`, JSON.stringify({ name, version: "1.0.0", license: licence })); write("shop/package.json", '{"dependencies":{"easy":"1"}}');
  add("easy", "MIT"); add("@x/choice", "(GPL-3.0 OR MIT)"); assert.equal(run("licence-and-credits-check", "licences.mjs", ["shop", "--fail"]).code, 0);
  add("strict", "AGPL-3.0-only"); add("silent"); const r = run("licence-and-credits-check", "licences.mjs", ["shop", "--fail"]); assert.equal(r.code, 1); assert.match(r.out, /^\s*Decide before publishing[\s\S]*AGPL-3\.0-only[\s\S]*Keep the licence text/); assert.match(r.out, /not stated\s+silent@1\.0\.0/); assert.match(r.out, /4 packages/);
  assert.equal(run("licence-and-credits-check", "licences.mjs", ["shop", "--fail", "--prod"]).code, 0);
});
