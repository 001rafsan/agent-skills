// Sound keys that let Bangla, Banglish and English spellings find each other.
// No packages and nothing from Node, so this file can be copied into a website as it is.

const SOUND = { ক: "k", খ: "k", গ: "g", ঘ: "g", ঙ: "n", চ: "s", ছ: "s", জ: "j", ঝ: "j", ঞ: "n", ট: "t", ঠ: "t", ড: "d", ঢ: "d", ণ: "n", ত: "t", থ: "t", দ: "d", ধ: "d", ন: "n", প: "p", ফ: "f", ব: "b", ভ: "b", ম: "m", য: "j", র: "r", ল: "l", শ: "s", ষ: "s", স: "s", হ: "h", "\u09ce": "t", "\u0982": "n" };
const NUKTA = "\u09bc", HASANT = "\u09cd", RI = "\u09c3";

function bangla(word) {
  const w = word
    .replace(/র(?:\u200d্|্\u200d)য/g, "র") // র‍্যাপ: r with a silent y
    .replace(/[\u200c\u200d]/g, "")
    .replace(/ক্ষ/g, "ক").replace(/জ্ঞ/g, "গ").replace(/হ্য/g, "জ").replace(/ঙ্গ/g, "ঙ") // written one way, spoken another
    .replace(/([ক-হ])্য/g, (all, c) => (c === "র" ? all : c)) // silent y: ব্যথা
    .replace(/([ক-হ])্ব/g, (all, c) => ("মবলর".includes(c) ? all : c)); // silent b: জ্বর, বিশ্ব
  let out = "", last = "", joined = false;
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (c >= "০" && c <= "৯") { out += c.charCodeAt(0) - 0x09e6; last = ""; continue; }
    if (c === HASANT) { joined = true; continue; }
    if (c === "ঋ" || c === RI) { out += "r"; last = "r"; joined = false; continue; }
    if (/[অ-ঔ]/.test(c)) { if (!i) out += "a"; last = ""; joined = false; continue; }
    if (!SOUND[c]) { if (c !== NUKTA) last = ""; continue; } // vowel signs and the rest
    if (c === "হ" && (joined || w[i - 1] === "\u0982")) { joined = false; continue; } // only breath: সিংহ
    let s = SOUND[c];
    if (w[i + 1] === NUKTA) { s = c === "য" ? "" : "r"; i++; }
    if (s && !(joined && s === last)) out += s;
    last = s; joined = false;
  }
  return out;
}

const LATIN = [[/^tion/, "sn"], [/^sch/, "sk"], [/^(?:tch|cch|chh|ch|sh|s)/, "s"], [/^cc(?=[eiy])/, "ks"], [/^c(?=[eiy])/, "s"], [/^(?:ck|kh|qu|[kqc])/, "k"], [/^x/, "ks"], [/^gh?/, "g"], [/^(?:jh|zh|[jz])/, "j"], [/^th?/, "t"], [/^dh?/, "d"], [/^(?:ph|f)/, "f"], [/^(?:bh|[bv])/, "b"], [/^(?:ng|n)/, "n"], [/^m/, "m"], [/^p/, "p"], [/^r/, "r"], [/^l/, "l"]];

function latin(word) {
  let out = "", last = "", rest = word, start = true, consonant = false;
  while (rest) {
    const c = rest[0];
    if (/\d/.test(c)) { out += c; last = ""; consonant = false; rest = rest.slice(1); start = false; continue; }
    if (/[aeiouwy]/.test(c)) { if (start) out += "a"; last = ""; consonant = false; rest = rest.slice(1); start = false; continue; }
    if (c === "h") { if (!consonant) { out += "h"; last = "h"; } rest = rest.slice(1); start = false; continue; } // after a consonant it is only breath: dh, rh
    const [rule, s] = LATIN.find(([r]) => r.test(rest)) ?? [/^./, ""];
    out += s[0] === last ? s.slice(1) : s;
    last = s.at(-1) ?? ""; consonant = true; start = false; rest = rest.slice(rest.match(rule)[0].length);
  }
  return out;
}

/** Small letters, one form for each character, no punctuation. */
export const plain = (text) => text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\u200c\u200d]+/gu, " ").trim();

/** "jor", "jhor", "joor" and "জ্বর" all give "jr". Words stay apart: "matha betha" gives "mt bt". */
export const key = (text) => plain(text).split(" ").filter(Boolean).map((w) => (/[\u0980-\u09ff]/.test(w) ? bangla(w) : latin(w.normalize("NFD").replace(/[^a-z0-9]/g, "")))).filter(Boolean).join(" ");

/** True if one letter added, removed or changed turns a into b. */
export function close(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let j = 0; while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return Math.max(a.length, b.length) - i - j <= 1;
}

/** entries: [{ item, names: ["Napa", "নাপা"] }]. Do this once, not for every search. */
export const build = (entries) => entries.map((e) => ({ ...e, texts: e.names.map(plain), keys: e.names.map(key) }));

/** Best matches first: exact text, start of a word, same key, key that starts the same, one letter different. */
export function search(query, index, limit = 20) {
  const q = plain(query), k = key(query), short = k.replace(/ /g, "").length < 3, hits = [];
  if (!q) return [];
  for (const e of index) {
    let best = 9;
    e.texts.forEach((t, i) => {
      const words = e.keys[i].split(" ");
      const rank = t === q ? 0 : (" " + t).includes(" " + q) ? 1 : k && (e.keys[i] === k || words.includes(k)) ? 2 : short || !k ? 9 : e.keys[i].startsWith(k) ? 3 : close(e.keys[i], k) || words.some((w) => w.length > 2 && close(w, k)) ? 4 : 9;
      if (rank < best) best = rank;
    });
    if (best < 9) hits.push({ ...e, rank: best });
  }
  return hits.sort((a, b) => a.rank - b.rank).slice(0, limit);
}
