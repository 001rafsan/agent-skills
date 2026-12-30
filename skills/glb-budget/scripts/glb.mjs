#!/usr/bin/env node
// Shows what a GLB model costs: triangles, draw calls, materials, textures on disk and on the GPU. Needs Node 18 or newer, no packages.
import fs from "node:fs";
import path from "node:path";

const HELP = `node glb.mjs <model.glb> [more.glb ...]`;
const files = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!files.length || process.argv.includes("--help")) { console.log(HELP); process.exit(files.length || process.argv.includes("--help") ? 0 : 2); }

const MB = 1024 * 1024, mb = (n) => (n / MB).toFixed(n < 10 * MB ? 2 : 1) + " MB";
const BUDGET = { phone: { download: 1.5 * MB, triangles: 50e3, calls: 20, gpu: 32 * MB }, desktop: { download: 4 * MB, triangles: 200e3, calls: 60, gpu: 128 * MB } };

function read(file) {
  const b = fs.readFileSync(file);
  if (b.length < 20 || b.readUInt32LE(0) !== 0x46546c67) throw new Error("not a GLB file. For .gltf, pack it first: npx @gltf-transform/cli copy in.gltf out.glb");
  if (b.readUInt32LE(4) !== 2) throw new Error("only glTF 2.0 is supported");
  let json, bin = Buffer.alloc(0);
  for (let at = 12; at + 8 <= b.length; ) {
    const size = b.readUInt32LE(at), type = b.readUInt32LE(at + 4), body = b.subarray(at + 8, at + 8 + size);
    if (type === 0x4e4f534a) json = JSON.parse(body.toString("utf8")); else if (type === 0x004e4942) bin = body;
    at += 8 + size;
  }
  if (!json) throw new Error("the file has no JSON part");
  return { json, bin, size: b.length };
}

/** Width and height from the first bytes of a picture. */
function dimensions(b) {
  if (b.length < 30) return null;
  if (b.readUInt32BE(0) === 0x89504e47) return ["png", b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return ["jpeg", b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += m === 0xff ? 1 : m === 0x01 || (m >= 0xd0 && m <= 0xd9) ? 2 : 2 + b.readUInt16BE(i + 2);
    }
    return null;
  }
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8 ") return ["webp", b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") { const v = b.readUInt32LE(21); return ["webp", 1 + (v & 0x3fff), 1 + ((v >>> 14) & 0x3fff)]; }
    if (kind === "VP8X") return ["webp", 1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  }
  if (b.toString("latin1", 1, 7) === "KTX 20") return ["ktx2", b.readUInt32LE(20), b.readUInt32LE(24)];
  if (b.toString("latin1", 4, 8) === "ftyp") { let w = 0, h = 0; for (let i = b.indexOf("ispe"); i > 0 && i + 16 <= b.length; i = b.indexOf("ispe", i + 4)) { const x = b.readUInt32BE(i + 8), y = b.readUInt32BE(i + 12); if (x * y > w * h) [w, h] = [x, y]; } if (w) return ["avif", w, h]; }
  return null;
}

function inspect(file) {
  const { json: g, bin, size } = read(file), views = g.bufferViews ?? [];
  // How often each mesh is drawn: walk the scene, because one mesh can hang on many nodes.
  const uses = new Map(), nodes = g.nodes ?? [], scenes = g.scenes ?? [], start = scenes.length ? scenes[g.scene ?? 0]?.nodes ?? [] : nodes.map((_, i) => i);
  const walk = (i, seen) => {
    const n = nodes[i]; if (!n || seen.has(i)) return;
    if (n.mesh !== undefined) { const inst = n.extensions?.EXT_mesh_gpu_instancing?.attributes, copies = inst ? g.accessors[Object.values(inst)[0]].count : 1, u = uses.get(n.mesh) ?? { calls: 0, copies: 0 }; u.calls++; u.copies += copies; uses.set(n.mesh, u); }
    if (scenes.length) for (const c of n.children ?? []) walk(c, new Set(seen).add(i));
  };
  for (const i of start) walk(i, new Set());
  let triangles = 0, calls = 0; const meshes = [];
  (g.meshes ?? []).forEach((m, i) => {
    let own = 0;
    for (const p of m.primitives) { const n = p.indices !== undefined ? g.accessors[p.indices].count : g.accessors[p.attributes.POSITION]?.count ?? 0, mode = p.mode ?? 4; own += mode === 4 ? n / 3 : mode === 5 || mode === 6 ? Math.max(0, n - 2) : 0; }
    const u = uses.get(i) ?? { calls: 0, copies: 0 }; triangles += own * u.copies; calls += m.primitives.length * u.calls; meshes.push({ name: m.name ?? `mesh ${i}`, own, copies: u.copies });
  });
  const roles = new Map(), textures = g.textures ?? [], image = (t) => { const x = textures[t]; return x?.extensions?.KHR_texture_basisu?.source ?? x?.extensions?.EXT_texture_webp?.source ?? x?.extensions?.EXT_texture_avif?.source ?? x?.source; };
  for (const m of g.materials ?? []) JSON.stringify(m, (key, v) => { if (/Texture$/.test(key) && v && v.index !== undefined) { const i = image(v.index); if (i !== undefined) roles.set(i, (roles.get(i) ?? new Set()).add(key.replace(/Texture$/, ""))); } return v; });
  let gpu = 0;
  const pictures = (g.images ?? []).map((im, i) => {
    const v = views[im.bufferView], data = v ? bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength) : im.uri?.startsWith("data:") ? Buffer.from(im.uri.split(",")[1], "base64") : im.uri && fs.existsSync(path.join(path.dirname(file), decodeURI(im.uri))) ? fs.readFileSync(path.join(path.dirname(file), decodeURI(im.uri))) : null;
    const d = data && dimensions(data), memory = d ? d[1] * d[2] * (d[0] === "ktx2" ? 1 : 4) * (4 / 3) : 0; gpu += memory;
    return { name: im.name ?? im.uri?.slice(0, 40) ?? `image ${i}`, bytes: data?.length ?? 0, d, memory, role: [...(roles.get(i) ?? ["unused"])].join(", ") };
  });
  return { size, triangles, calls, meshes, pictures, gpu, materials: (g.materials ?? []).length, animations: (g.animations ?? []).length, extensions: g.extensionsUsed ?? [] };
}

let bad = 0;
for (const file of files) {
  let r;
  try { r = inspect(file); } catch (e) { console.error(`${file}: ${e.message}`); bad = 2; continue; }
  console.log(`\n${path.basename(file)}`);
  console.log(`  download    ${mb(r.size)}\n  triangles   ${Math.round(r.triangles).toLocaleString("en")}\n  draw calls  ${r.calls}\n  materials   ${r.materials}\n  animations  ${r.animations}\n  GPU memory  about ${mb(r.gpu)} for textures, with mipmaps\n  extensions  ${r.extensions.join(", ") || "none"}`);
  if (r.pictures.length) console.log("  textures\n" + r.pictures.sort((a, b) => b.memory - a.memory).map((p) => `    ${(p.d ? `${p.d[1]} x ${p.d[2]} ${p.d[0]}` : "unreadable").padEnd(18)} ${(p.bytes / 1024).toFixed(0).padStart(6)} KB on disk  ${mb(p.memory).padStart(9)} on the GPU  ${p.role}  ${p.name}`).join("\n"));
  const heavy = r.meshes.filter((m) => m.own * m.copies > 0).sort((a, b) => b.own * b.copies - a.own * a.copies).slice(0, 5);
  if (heavy.length > 1) console.log("  heaviest meshes\n" + heavy.map((m) => `    ${Math.round(m.own * m.copies).toLocaleString("en").padStart(10)}  ${m.name}${m.copies > 1 ? ` (${m.copies} copies)` : ""}`).join("\n"));
  for (const [device, b] of Object.entries(BUDGET)) { const over = [r.size > b.download && "download", r.triangles > b.triangles && "triangles", r.calls > b.calls && "draw calls", r.gpu > b.gpu && "GPU memory"].filter(Boolean); console.log(`  ${device.padEnd(10)}  ${over.length ? "over budget: " + over.join(", ") : "within budget"}`); }
}
process.exit(bad);
