// Reports how often the correct option is the longest (a test-taking tell). node tools/length_bias.js [idPrefixRegex]
global.window = global; const fs = require("fs");
["core", "integration", "leadership"].filter(d => fs.existsSync("content/" + d)).forEach(d => fs.readdirSync("content/" + d).filter(n => /^(blueprint|questions.*|case)\.js$/.test(n)).sort((a, b) => a === "blueprint.js" ? -1 : b === "blueprint.js" ? 1 : a.localeCompare(b)).forEach(f => eval(fs.readFileSync("content/" + d + "/" + f, "utf8"))));
const re = new RegExp(process.argv[2] || ".");
const all = CPSM.qs.concat(CPSM.cases.flatMap(c => c.qs)).filter(q => re.test(q.id));
let longest = 0, shortest = 0; const flagged = [];
all.forEach(q => { const L = q.o.map(o => o.length), d = Math.max(...L.filter((_, i) => i !== q.a)); if (L[q.a] > d) longest++; if (L[q.a] < Math.min(...L.filter((_, i) => i !== q.a))) shortest++; if (L[q.a] > d * 1.15) flagged.push(q.id); });
console.log(`n=${all.length}: correct strictly longest ${Math.round(100 * longest / all.length)}%, strictly shortest ${Math.round(100 * shortest / all.length)}%; longest by >15%: ${flagged.length}`);
if (process.argv[3]) console.log(flagged.join(" "));
