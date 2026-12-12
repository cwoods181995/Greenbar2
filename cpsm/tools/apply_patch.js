// Applies tools/patch_options.js to the content files, then spreads correct answers across positions A-D.
const fs = require("fs"); const P = require(process.argv[2] || "./patch_options.js");
const h = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function fix(id, o, a) {
  if (P[id]) { if (P[id].length !== 4) throw id; o = P[id].slice(); used.add(id); }
  const t = h(id) % 4; if (t !== a) { [o[t], o[a]] = [o[a], o[t]]; a = t; } return [o, a];
}
const used = new Set();
for (const f of ["core", "integration", "leadership"].filter(d => fs.existsSync("content/" + d)).flatMap(d => fs.readdirSync("content/" + d).filter(n => /^questions.*\.js$/.test(n)).map(n => d + "/" + n.slice(0, -3)))) {
  const p = `content/${f}.js`; const lines = fs.readFileSync(p, "utf8").split("\n");
  const out = lines.map(L => { const m = L.match(/^(\[".*\])(,?)\s*$/); if (!m) return L;
    const row = JSON.parse(m[1]); const [o, a] = fix(row[0], row[4], row[5]); row[4] = o; row[5] = a; return JSON.stringify(row) + m[2]; });
  fs.writeFileSync(p, out.join("\n"));
}
const cp = "content/core/case.js"; let cs = fs.readFileSync(cp, "utf8");
cs = cs.split("\n").map(L => { const m = L.match(/id: "(K[A-Z]\d)"/); if (!m) return L;
  return L.replace(/o: (\[.*\]), a: (\d)/, (_, o, a) => { const [o2, a2] = fix(m[1], JSON.parse(o), +a); return `o: ${JSON.stringify(o2)}, a: ${a2}`; }); }).join("\n");
fs.writeFileSync(cp, cs);
const miss = Object.keys(P).filter(k => !used.has(k)); console.log("patched", used.size, "unused patch ids:", miss.join(",") || "none");
