// Applies a [prefix, replacement, ...] patch to question distractors. The replacement goes to the distractor that
// shares the longest common prefix with it (>= 8 chars, an elaboration); otherwise to the distractor starting with prefix.
const fs = require("fs"); const P = require(require("path").resolve(process.argv[2])); const used = new Set();
const lcp = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i].toLowerCase() === b[i].toLowerCase()) i++; return i; };
for (const f of ["integration", "leadership", "core"].flatMap(d => fs.readdirSync("content/" + d).filter(n => /^questions.*\.js$/.test(n)).map(n => `content/${d}/${n}`))) {
  const lines = fs.readFileSync(f, "utf8").split("\n");
  fs.writeFileSync(f, lines.map(L => { const m = L.match(/^(\[".*\])(,?)\s*$/); if (!m) return L; const row = JSON.parse(m[1]); const x = P[row[0]]; if (!x) return L;
    for (let k = 0; k < x.length; k += 2) { const [pre, rep] = [x[k], x[k + 1]]; let best = -1, bl = 0;
      row[4].forEach((o, i) => { if (i === row[5]) return; const l = lcp(o, rep); if (l > bl) { bl = l; best = i; } });
      if (bl < 8) best = row[4].findIndex((o, i) => i !== row[5] && o.startsWith(pre));
      if (best < 0) throw new Error(row[0] + " prefix not found: " + pre); row[4][best] = rep; }
    if (new Set(row[4]).size !== 4) throw new Error("dup option " + row[0]); used.add(row[0]); return JSON.stringify(row) + m[2]; }).join("\n"));
}
const miss = Object.keys(P).filter(k => !used.has(k)); console.log("patched", used.size, "missing:", miss.join(",") || "none");
