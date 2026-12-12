// Applies a [correct, d1, d2, d3] patch: keeps each question's answer position, fills the rest in order.
const fs = require("fs"); const P = require(process.argv[2]); const used = new Set();
for (const f of ["core", "integration", "leadership"].filter(d => fs.existsSync("content/" + d)).flatMap(d => fs.readdirSync("content/" + d).filter(n => /^questions.*\.js$/.test(n)).map(n => d + "/" + n))) {
  const p = "content/" + f; const lines = fs.readFileSync(p, "utf8").split("\n");
  fs.writeFileSync(p, lines.map(L => { const m = L.match(/^(\[".*\])(,?)\s*$/); if (!m) return L; const row = JSON.parse(m[1]); const x = P[row[0]]; if (!x) return L;
    if (x.length !== 4) throw row[0]; const d = x.slice(1), o = []; for (let i = 0; i < 4; i++) o.push(i === row[5] ? x[0] : d.shift());
    row[4] = o; used.add(row[0]); return JSON.stringify(row) + m[2]; }).join("\n"));
}
for (const d of ["core", "integration", "leadership"].filter(d => fs.existsSync(`content/${d}/case.js`))) {
  const cp = `content/${d}/case.js`; fs.writeFileSync(cp, fs.readFileSync(cp, "utf8").split("\n").map(L => { const m = L.match(/id: "(K[A-Z]+\d)"/); if (!m || !P[m[1]]) return L;
    return L.replace(/o: (\[.*\]), a: (\d)/, (_, o, a) => { a = +a; const x = P[m[1]], dd = x.slice(1), out = []; for (let i = 0; i < 4; i++) out.push(i === a ? x[0] : dd.shift()); used.add(m[1]); return `o: ${JSON.stringify(out)}, a: ${a}`; }); }).join("\n")); }
const miss = Object.keys(P).filter(k => !used.has(k)); console.log("patched", used.size, "missing:", miss.join(",") || "none");
