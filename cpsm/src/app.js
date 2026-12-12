{
// ---------- data prep ----------
const C = window.CPSM;
const SEC = Object.fromEntries(C.sections.map(s => [s.id, s]));
const TASK = {};
C.sections.forEach(s => s.tasks.forEach(([id, q, d]) => (TASK[id] = { id, q, d, sec: s.id })));
const LES = Object.fromEntries(C.lessons.map(l => [l.id, l]));
const LORDER = C.sections.flatMap(s => C.lessons.filter(l => l.sec === s.id));
const QS = C.qs, QBY = Object.fromEntries(QS.map(q => [q.id, q]));
const secOfQ = q => { const [n, l] = q.t.split("-"); return ({ 1: "", 2: "I", 3: "L" })[n] + l; };
QS.forEach(q => (q.sec = secOfQ(q)));
const CASEQ = C.cases.flatMap(c => c.qs.map(q => Object.assign(q, { sec: c.sec, kase: true })));
CASEQ.forEach(q => (QBY[q.id] = q));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const CARDS = [], CBY = {};
LORDER.forEach(l => l.blocks.filter(b => b[0] === "terms").forEach(b => b[1].forEach(([term, def]) => {
  const ex = SEC[l.sec].exam; const id = (ex === "core" ? "t-" : "t-" + ex + "-") + slug(term); if (CBY[id]) return; const c = { id, term, def, sec: l.sec, lesson: l.id }; CARDS.push(c); CBY[id] = c; })));
const lessonOfTask = t => LORDER.find(l => l.tasks.includes(t));
// ---------- current exam ----------
const EXAMS = Object.fromEntries(C.exams.map(e => [e.id, e]));
const exOf = sec => (SEC[sec] ? SEC[sec].exam : "core");
let EX = "core"; try { const x = localStorage.getItem("cpsm-blueprint-v1-ex"); if (x && EXAMS[x] && EXAMS[x].built) EX = x; } catch (e) {}
const X = () => EXAMS[EX];
const XS = () => C.sections.filter(s => s.exam === EX);
const XL = () => LORDER.filter(l => exOf(l.sec) === EX);
const XQ = () => QS.filter(q => exOf(q.sec) === EX);
const XC = () => CARDS.filter(c => exOf(c.sec) === EX);
function setEx(id) { if (!EXAMS[id] || !EXAMS[id].built || id === EX) return; EX = id; try { localStorage.setItem("cpsm-blueprint-v1-ex", id); } catch (e) {} P = null; K = null; MT.tool = null; }

// ---------- helpers ----------
const now = () => Date.now(), DAY = 864e5;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pctS = (c, n) => n ? Math.round(100 * c / n) + "%" : "—";
const L = "ABCD";
const todayStr = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const parseDay = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmtDay = d => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });

// ---------- state & persistence ----------
const KEY = "cpsm-blueprint-v1";
const blank = () => ({ v: 1, lessons: {}, q: {}, cards: {}, reports: {}, mocks: [], plan: null });
let S = (() => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.v) return Object.assign(blank(), x); } catch (e) {} return blank(); })();
function merge(a, b) {
  const o = blank();
  for (const k of ["lessons", "q", "cards", "reports"]) { o[k] = Object.assign({}, a[k]); for (const [id, v] of Object.entries((b && b[k]) || {})) { const cur = o[k][id]; if (!cur || (v.t || 0) > (cur.t || 0)) o[k][id] = v; } }
  const m = new Map(); [...(a.mocks || []), ...((b && b.mocks) || [])].forEach(x => m.set(x.id, x));
  o.mocks = [...m.values()].sort((x, y) => x.t - y.t).slice(-30);
  o.plan = [a.plan, b && b.plan].filter(Boolean).sort((x, y) => y.t - x.t)[0] || null;
  return o;
}
let sync = "local", cloudDoc = null, pushing = false, pushAgain = false, pushTimer = null;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (cloudDoc) { clearTimeout(pushTimer); pushTimer = setTimeout(push, 2500); } badge(); }
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
async function push() {
  if (!cloudDoc) return; if (pushing) { pushAgain = true; return; } pushing = true;
  try {
    const snap = await withTimeout(cloudDoc.get(), 10000);
    if (snap.exists) { const d = snap.data(); if (d && d.s) S = merge(S, JSON.parse(d.s)); }
    else if (snap.metadata && snap.metadata.fromCache) { throw new Error("cache only"); }
    await withTimeout(cloudDoc.set({ s: JSON.stringify(S), t: now() }), 10000);
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    sync = "cloud";
  } catch (e) { sync = "retry"; setTimeout(push, 20000); }
  pushing = false; badge(); if (pushAgain) { pushAgain = false; push(); }
}
async function initCloud() {
  if (!(window.claude && typeof window.claude.use === "function")) return;
  try {
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return; const id = await user.id(); if (!id) return;
    cloudDoc = db.doc("data/users/" + id + "/blueprint"); sync = "connecting"; badge();
    const before = JSON.stringify(S);
    await push();
    if (JSON.stringify(S) !== before) render();
  } catch (e) { sync = "local"; badge(); }
}
function badge() {
  const el = $("#sync"); if (!el) return;
  const t = { local: ["Saved on this device", false], connecting: ["Connecting…", false], cloud: ["Synced to your Claude account", true], retry: ["Sync paused, retrying", false] }[sync];
  el.innerHTML = `<span class="dot ${t[1] ? "on" : ""}"></span>${t[0]}`;
  const n = dueCards().length; const nb = $("#nav-cards .n"); if (nb) { nb.textContent = n; nb.style.display = n ? "" : "none"; }
}

// ---------- derived progress ----------
const qStat = id => S.q[id];
function secMastery(sid) { const pool = QS.filter(q => q.sec === sid); const ok = pool.filter(q => qStat(q.id) && qStat(q.id).ok).length; return { ok, n: pool.length, seen: pool.filter(q => qStat(q.id)).length }; }
function totals() { let n = 0, c = 0; Object.entries(S.q).forEach(([id, v]) => { if (QBY[id] && exOf(QBY[id].sec) === EX) { n += v.n || 0; c += v.c || 0; } }); return { n, c }; }
function record(q, ok) { const v = S.q[q.id] || { n: 0, c: 0 }; S.q[q.id] = { n: v.n + 1, c: v.c + (ok ? 1 : 0), ok, t: now() }; }
const lessonDone = id => S.lessons[id] && S.lessons[id].done;
const INT = [0, 1, 3, 7, 16, 35, 80];
const dueCards = () => XC().filter(c => S.cards[c.id] && S.cards[c.id].due <= now());

// ---------- shell ----------
const TABS = [["plan", "Plan"], ["learn", "Learn"], ["sheet", "Cheat sheet"], ["practice", "Practice"], ["cards", "Cards"], ["mock", "Mock exam"], ["math", "Math lab"], ["case", "Kestrel case"], ["glossary", "Glossary"], ["about", "About"]];
function shell() {
  document.body.insertAdjacentHTML("afterbegin", `<header class="top"><div class="strip"><div class="mark">Blueprint <small>CPSM study lab</small></div><div class="seg exsw" role="group" aria-label="Exam">${C.exams.map(e => `<button data-ex="${e.id}" ${e.built ? "" : "disabled title=\"Coming in a later build\""}>${e.short}</button>`).join("")}</div><div class="rev" id="sync"></div></div>
  <nav>${TABS.map(([k, t]) => `<a href="#${k}" id="nav-${k}">${t}${k === "cards" ? '<span class="n" style="display:none"></span>' : ""}</a>`).join("")}</nav></header>
  <main id="view"></main><div class="dialog" id="dlg"><div class="sheet" role="dialog" aria-modal="true"><p id="dlg-t"></p><textarea id="dlg-in" rows="4" style="display:none;margin-bottom:12px" aria-label="Details"></textarea><div class="row"><button class="btn pri" id="dlg-ok">OK</button><button class="btn" id="dlg-no">Cancel</button></div></div></div>`);
  $$("[data-ex]").forEach(b => (b.onclick = () => { const was = current; setEx(b.dataset.ex); if (["lesson", "case", "math", "practice"].includes(was) && location.hash !== "#" + was) location.hash = "#" + was; else render(); }));
  $("#dlg-no").onclick = () => closeDlg(false); $("#dlg-ok").onclick = () => closeDlg(true);
}
let dlgRes = null;
function ask(text, ok = "OK", input = null) { $("#dlg-t").textContent = text; $("#dlg-ok").textContent = ok; const ti = $("#dlg-in"); ti.style.display = input == null ? "none" : ""; ti.value = input || ""; $("#dlg").classList.add("on"); (input == null ? $("#dlg-ok") : ti).focus(); return new Promise(r => (dlgRes = r)); }
function closeDlg(v) { $("#dlg").classList.remove("on"); const ti = $("#dlg-in"); if (dlgRes) dlgRes(v && ti.style.display !== "none" ? ti.value : v); dlgRes = null; }
async function reportQ(id) { const q = QBY[id]; if (!q) return; const cur = S.reports[id] && !S.reports[id].off ? S.reports[id].note : "";
  const note = await ask(`Report a problem with ${id} (${q.t}). What looks wrong? A wrong key, unclear wording, an outdated fact…`, "Save report", cur);
  if (typeof note === "string") { S.reports[id] = { note: note.trim() || "(no details)", t: now() }; save(); const b = document.querySelector(`[data-rep="${id}"]`); if (b) b.textContent = "Reported ✓"; } }
document.addEventListener("click", e => { const b = e.target.closest("[data-rep]"); if (b) { e.preventDefault(); reportQ(b.dataset.rep); } });
const repBtn = id => `<button class="linkbtn" data-rep="${id}">${S.reports[id] && !S.reports[id].off ? "Reported ✓" : "Report a problem"}</button>`;

let current = "plan", arg = "";
function route() {
  const h = (location.hash || "#plan").slice(1); const i = h.indexOf("-");
  current = i < 0 ? h : h.slice(0, i); arg = i < 0 ? "" : h.slice(i + 1);
  if (!VIEWS[current]) { current = "plan"; arg = ""; }
  if (arg) { const ex = current === "lesson" && LES[arg] ? exOf(LES[arg].sec) : current === "practice" && SEC[arg] ? SEC[arg].exam : current === "case" && C.cases[+arg] ? exOf(C.cases[+arg].sec) : current === "math" ? (C.math.find(t => t.id === arg) || {}).sec : null; if (ex) setEx(SEC[ex] ? exOf(ex) : ex); }
  render(); window.scrollTo(0, 0);
}
function render() {
  const tab = current === "lesson" ? "learn" : current;
  $$("nav a").forEach(a => a.classList.toggle("on", a.id === "nav-" + tab));
  const on = $("#nav-" + tab); if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  clearInterval(timerId);
  $("#view").innerHTML = VIEWS[current](arg) || "";
  (AFTER[current] || (() => {}))(arg);
  $$("[data-ex]").forEach(b => b.classList.toggle("on", b.dataset.ex === EX));
  badge();
}
const AFTER = {};

// ---------- PLAN ----------
function blueprintBar() {
  const total = XS().reduce((a, s) => a + s.q, 0); let acc = 0;
  return `<div class="bp" aria-label="${X().short} exam blueprint by section, filled by mastery"><div class="bp-track">${XS().map(s => {
    const m = secMastery(s.id); const f = m.n ? m.ok / m.n : 0; acc += s.q;
    return `<a class="bp-seg" href="#learn" style="flex:${s.q}" title="${esc(s.name)}: ${s.q} questions, mastery ${Math.round(f * 100)}%"><div class="hatch"></div><div class="fill" style="height:${f * 100}%;background:${s.color}"></div><span>${s.id}</span><em>${s.q}</em></a>`; }).join("")}</div>
  <div class="bp-dim"><span>0</span><span class="bp-mid">${X().short}: ${total} scored questions, drawn to scale; fill = mastery</span><span>${total}</span></div>
  <div class="legend">${XS().map(s => { const m = secMastery(s.id); return `<a href="#practice-${s.id}"><i style="background:${s.color}"></i><span><b>${s.id}</b> ${esc(s.name)} · ${s.q}q · ${pctS(m.ok, m.n)} mastered</span></a>`; }).join("")}</div></div>`;
}
function nextUp() {
  const due = dueCards().length;
  const nextL = XL().find(l => !lessonDone(l.id));
  const weak = XS().map(s => ({ s, m: secMastery(s.id) })).filter(x => x.m.seen >= 5).sort((a, b) => a.m.ok / a.m.n - b.m.ok / b.m.n)[0];
  const items = [];
  if (due) items.push(`<a class="btn pri" href="#cards">Review ${due} due card${due > 1 ? "s" : ""}</a>`);
  if (nextL) items.push(`<a class="btn ${due ? "" : "pri"}" href="#lesson-${nextL.id}">Next lesson: ${nextL.id} ${esc(nextL.title)}</a>`);
  if (weak) items.push(`<a class="btn" href="#practice-${weak.s.id}">Drill weakest section: ${esc(weak.s.name)}</a>`);
  if (!nextL) items.push(`<a class="btn pri" href="#mock">Take a timed mock exam</a>`);
  return `<div class="sheet next"><h3 style="margin-top:0">Next up</h3><div class="row">${items.join("")}</div></div>`;
}
function weeksPlan() {
  const p = S.plan; const today = parseDay(todayStr());
  let weeks = 10, label = "Self-paced 10-week plan (set a target date to fit it to your calendar)";
  if (p && p.date) { const d = parseDay(p.date); weeks = Math.max(3, Math.floor((d - today) / (7 * DAY))); label = `${weeks}-week plan to ${d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}`; }
  const review = weeks >= 8 ? 2 : 1, study = weeks - review;
  const totalMin = XL().reduce((a, l) => a + l.mins, 0), per = totalMin / study;
  const buckets = Array.from({ length: study }, () => []); let acc = 0;
  XL().forEach(l => { const w = Math.min(study - 1, Math.floor(acc / per)); buckets[w].push(l); acc += l.mins; });
  const rows = buckets.map((ls, i) => { const st = new Date(today.getTime() + i * 7 * DAY);
    const secs = [...new Set(ls.map(l => l.sec))].map(s => SEC[s].name).join(", ");
    return `<div class="week"><b>Week ${i + 1}<br><span class="small muted">${fmtDay(st)}</span></b><div>${ls.length ? ls.map(l => `<a href="#lesson-${l.id}">${lessonDone(l.id) ? "✓ " : ""}${l.id} ${esc(l.title)}</a>`).join("<br>") : '<span class="muted">Catch-up and practice</span>'}<div class="small muted">Then: practice questions for ${esc(secs || "earlier sections")}; 10 minutes of cards daily.</div></div></div>`; });
  for (let r = 0; r < review; r++) { const st = new Date(today.getTime() + (study + r) * 7 * DAY);
    rows.push(`<div class="week"><b>Week ${study + r + 1}<br><span class="small muted">${fmtDay(st)}</span></b><div>${r === 0 ? "Full timed mock exam, then drill the two weakest sections and all missed questions." : "Second full mock; review traps and every card still in box 1–2. Light review the day before."}</div></div>`); }
  return `<h3>${label}</h3>${rows.join("")}`;
}
function exProgress(ex) {
  const ls = LORDER.filter(l => exOf(l.sec) === ex), qs = QS.filter(q => exOf(q.sec) === ex), cs = CARDS.filter(c => exOf(c.sec) === ex);
  const ans = qs.filter(q => S.q[q.id]), ok = qs.filter(q => S.q[q.id] && S.q[q.id].ok).length;
  const ms = S.mocks.filter(m => (m.exam || "core") === ex && m.mode === "full"), mAll = S.mocks.filter(m => (m.exam || "core") === ex);
  return { lessons: ls.filter(l => lessonDone(l.id)).length, nl: ls.length, ok, nq: qs.length, seen: ans.length,
    due: cs.filter(c => S.cards[c.id] && S.cards[c.id].due <= now()).length, cardsSeen: cs.filter(c => S.cards[c.id]).length, nc: cs.length,
    best: mAll.length ? Math.max(...mAll.map(m => Math.round(100 * m.c / m.n))) : null, fulls: ms.length };
}
function allExams() {
  const rows = C.exams.map(e => { const p = exProgress(e.id), mast = Math.round(100 * p.ok / p.nq);
    return `<tr${e.id === EX ? ' class="cur"' : ""}><td><button class="linkbtn" data-goex="${e.id}">${esc(e.short)}</button><div class="small muted">${e.scored}q · ${e.minutes} min</div></td>
    <td>${p.lessons}/${p.nl}<div class="bar"><i style="width:${Math.round(100 * p.lessons / p.nl)}%"></i></div></td>
    <td>${mast}%<div class="small muted">${p.ok} of ${p.nq} right last try</div></td>
    <td>${p.due}<div class="small muted">${p.cardsSeen}/${p.nc} started</div></td>
    <td>${p.best === null ? "—" : p.best + "%"}<div class="small muted">${p.fulls} full form${p.fulls === 1 ? "" : "s"}</div></td></tr>`; }).join("");
  return `<div class="sheet"><h2 style="margin-top:0">All three exams</h2><p>CPSM needs all three exams, taken in any order. Each keeps its own plan, cards and mocks; this table shows them side by side. Mastery counts questions whose most recent attempt was correct.</p>
  <table class="stack prog"><thead><tr><th>Exam</th><th>Lessons</th><th>Mastery</th><th>Cards due</th><th>Best mock</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
const VIEWS = {};
VIEWS.plan = () => {
  const t = totals(), done = XL().filter(l => lessonDone(l.id)).length, xm = XM(), best = xm.length ? Math.max(...xm.map(m => Math.round(100 * m.c / m.n))) : null;
  return `<div class="title-block"><div><h1>CPSM ${X().short}, drawn to scale</h1><p class="muted" style="margin:0">Original lessons, ${XQ().length} practice questions, ${XC().length} flashcards, timed mocks and a math lab, mapped to every task on ISM's current ${X().short} blueprint.</p><p class="small" style="margin:12px 0 0">The loop: read a lesson → answer its questions right away → let flashcards return on schedule → timed mocks once the content is covered.</p></div>
  <div class="tb-side"><div>Exam<b>${X().short} · ${X().scored}q · ${X().minutes} min</b></div><div>Spec revision<b>Handbook, Aug 2026</b></div><div>Pass mark<b>400 of 600 (scaled)</b></div></div></div>
  ${blueprintBar()}
  <div class="stats"><div>Lessons<b>${done}/${XL().length}</b></div><div>Questions answered<b>${t.n}</b></div><div>Accuracy<b>${pctS(t.c, t.n)}</b></div><div>Cards due<b>${dueCards().length}</b></div><div>Best mock<b>${best === null ? "—" : best + "%"}</b></div></div>
  ${nextUp()}
  <div class="sheet"><h2 style="margin-top:0">Study plan</h2><div class="row" style="align-items:end"><div style="flex:1 1 220px"><label for="pdate">Target exam date (optional)</label><input type="date" id="pdate" value="${S.plan && S.plan.date ? S.plan.date : ""}" min="${todayStr()}"></div><button class="btn" id="pclear">Clear date</button></div>
  ${weeksPlan()}</div>
  ${allExams()}`;
};
AFTER.plan = () => {
  $$("[data-goex]").forEach(b => (b.onclick = () => { setEx(b.dataset.goex); render(); window.scrollTo(0, 0); }));
  $("#pdate").onchange = e => { S.plan = { date: e.target.value || null, t: now() }; save(); render(); };
  $("#pclear").onclick = () => { S.plan = { date: null, t: now() }; save(); render(); };
};

// ---------- LEARN ----------
VIEWS.learn = () => `<h1>Learn</h1><p class="muted">${XL().length} lessons across the ${XS().length} ${X().short} sections, about ${Math.round(XL().reduce((a, l) => a + l.mins, 0) / 60)} hours of reading. Each ends with practice on its exact blueprint tasks.</p>
${XS().map(s => { const ls = C.lessons.filter(l => l.sec === s.id); const d = ls.filter(l => lessonDone(l.id)).length;
  return `<div class="sheet"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${s.id} · ${esc(s.name)}</h2><span class="tag">${s.q} questions · ${d}/${ls.length} done</span></div>
  <div class="lesson-list">${ls.map(l => `<a href="#lesson-${l.id}"><span class="chk ${lessonDone(l.id) ? "on" : ""}">${lessonDone(l.id) ? "✓" : ""}</span><span><b>${l.id}</b> ${esc(l.title)}<br><span class="small muted">${esc(l.goal)}</span></span><span class="small muted">${l.mins} min</span></a>`).join("")}</div>
  <details class="small" style="margin-top:10px"><summary>Blueprint tasks in this section</summary><table class="stack"><thead><tr><th>Task</th><th>Questions</th><th>What it covers (paraphrased)</th></tr></thead><tbody>${s.tasks.map(([id, q, d]) => `<tr><td><span class="tag">${id}</span></td><td>${q}</td><td>${esc(d)}</td></tr>`).join("")}</tbody></table></details></div>`; }).join("")}`;

function block(b) {
  switch (b[0]) {
    case "p": return `<p>${md(b[1])}</p>`;
    case "h": return `<h3>${md(b[1])}</h3>`;
    case "ul": return `<ul>${b[1].map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
    case "ol": return `<ol>${b[1].map(x => `<li>${md(x)}</li>`).join("")}</ol>`;
    case "trap": return `<div class="trap"><b>Exam trap.</b> ${md(b[1])}</div>`;
    case "ex": return `<div class="ex"><b>${md(b[1])}</b><pre>${esc(b[2])}</pre></div>`;
    case "kestrel": return `<div class="kes"><b>At Kestrel.</b> ${md(b[1])}</div>`;
    case "table": { const lk = b[1][b[1].length - 1] === "Lesson"; return `<div class="scroll"><table class="stack"><thead><tr>${b[1].map(h => `<th>${md(h)}</th>`).join("")}</tr></thead><tbody>${b[2].map(r => `<tr>${r.map((c, j) => `<td>${lk && j === r.length - 1 && LES[c] ? `<a href="#lesson-${c}">${c}</a>` : md(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
    case "terms": return `<h3>Key terms <span class="small muted">(these become your flashcards)</span></h3><dl class="terms">${b[1].map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>`;
    case "src": return `<h3>Go deeper (free sources)</h3><ul class="small">${b[1].map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
  } return "";
}
VIEWS.lesson = id => {
  const l = LES[id]; if (!l) return `<p>Lesson not found. <a href="#learn">Back to lessons</a></p>`;
  const i = XL().indexOf(l), prev = XL()[i - 1], next = XL()[i + 1];
  const nq = XQ().filter(q => l.tasks.includes(q.t)).length;
  return `<p class="small"><a href="#learn">Learn</a> / ${l.sec} · ${esc(SEC[l.sec].name)}</p>
  <article class="sheet lesson"><h1>${esc(l.title)}</h1><p class="muted">${esc(l.goal)}</p><div class="qmeta">${l.tasks.map(t => `<span class="tag">${t}</span>`).join("")}<span class="tag">${l.mins} min</span></div>
  ${l.blocks.map(block).join("")}</article>
  <div class="sheet"><div class="row"><button class="btn ${lessonDone(id) ? "" : "pri"}" id="ldone">${lessonDone(id) ? "✓ Completed (undo)" : "Mark lesson complete"}</button><button class="btn" id="lprac">Practice these tasks (${nq} questions)</button></div>
  <div class="row" style="justify-content:space-between;margin-top:14px">${prev ? `<a class="btn" href="#lesson-${prev.id}">← ${prev.id}</a>` : "<span></span>"}${next ? `<a class="btn" href="#lesson-${next.id}">${next.id} →</a>` : `<a class="btn" href="#mock">Take a mock exam →</a>`}</div></div>`;
};
AFTER.lesson = id => {
  const l = LES[id]; if (!l) return;
  $("#ldone").onclick = () => { const d = !lessonDone(id); S.lessons[id] = { done: d, t: now() };
    if (d) XC().filter(c => c.lesson === id && !S.cards[c.id]).forEach(c => (S.cards[c.id] = { b: 0, due: now(), t: now() }));
    save(); render(); };
  $("#lprac").onclick = () => { if (!lessonDone(id)) { S.lessons[id] = { done: true, t: now() }; XC().filter(c => c.lesson === id && !S.cards[c.id]).forEach(c => (S.cards[c.id] = { b: 0, due: now(), t: now() })); save(); }
    startPractice({ tasks: l.tasks, mode: "smart", count: Math.min(12, XQ().filter(q => l.tasks.includes(q.t)).length), from: "lesson-" + id }); };
};

// ---------- CHEAT SHEET ----------
VIEWS.sheet = () => `<h1>${X().short} cheat sheet</h1><p class="muted">Every formula, framework and exam trap from the ${X().short} lessons on one scrolling page. Use it for the last review before a mock, not as a first read.</p>
<div class="row scroll" style="flex-wrap:nowrap;margin-bottom:14px"><a class="btn" href="#sheet" data-jump="cs-f">Formulas</a><a class="btn" href="#sheet" data-jump="cs-k">Frameworks</a><a class="btn" href="#sheet" data-jump="cs-t">Exam traps</a></div>
<div class="sheet lesson">${(C.cheat[EX] || []).map((b, i) => b[0] === "h" ? `<h2 id="${i ? "cs-k" : "cs-f"}"${i ? "" : ' style="margin-top:0"'}>${md(b[1])}</h2>` : block(b)).join("")}
<h2 id="cs-t">Exam traps, by section</h2>${XS().map(s => { const ls = XL().filter(l => l.sec === s.id); return `<h3>${s.id} · ${esc(s.name)}</h3><ul>${ls.flatMap(l => l.blocks.filter(b => b[0] === "trap").map(b => `<li>${md(b[1])} <a class="small" href="#lesson-${l.id}">${l.id}</a></li>`)).join("")}</ul>`; }).join("")}</div>`;
AFTER.sheet = () => $$("[data-jump]").forEach(a => (a.onclick = e => { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }));

// ---------- question widget ----------
function qHTML(q, st) {
  const order = st.order; const picked = st.pick;
  return `<div class="qmeta"><span class="tag">${q.t}</span><span class="tag">${esc(SEC[q.sec].name)}</span><span class="tag">${"●".repeat(q.d)}${"○".repeat(3 - q.d)} difficulty</span></div>
  <p class="q">${md(q.q)}</p><div class="opts">${order.map((oi, k) => {
    let cls = ""; if (picked != null) { if (oi === q.a) cls = "right"; else if (oi === picked) cls = "wrong"; }
    return `<button class="opt ${cls}" data-o="${oi}" ${picked != null ? "disabled" : ""}><span class="l">${L[k]}</span><span>${md(q.o[oi])}</span></button>`; }).join("")}</div>
  ${picked != null ? `<div class="expl ${picked === q.a ? "" : "bad"}"><b>${picked === q.a ? "Correct." : "Not quite. The answer is " + L[order.indexOf(q.a)] + "."}</b> ${md(q.e)}${lessonOfTask(q.t) && !q.kase ? ` <a href="#lesson-${lessonOfTask(q.t).id}">Review lesson ${lessonOfTask(q.t).id}</a>` : ""} ${repBtn(q.id)}</div>` : ""}`;
}

// ---------- PRACTICE ----------
let P = null; // practice session
function pickQs({ sec, tasks, mode, count }) {
  let pool = XQ().filter(q => (!sec || q.sec === sec) && (!tasks || tasks.includes(q.t)));
  if (mode === "missed") pool = pool.filter(q => S.q[q.id] && !S.q[q.id].ok);
  if (mode === "new") pool = pool.filter(q => !S.q[q.id]);
  const score = q => { const v = S.q[q.id]; if (!v) return 2 + Math.random(); if (!v.ok) return 3 + Math.random(); return 1 / (1 + v.c) + Math.random() * 0.6 - (now() - v.t < DAY ? 0.5 : 0); };
  pool = mode === "all" ? shuffle(pool) : pool.map(q => [score(q), q]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  return shuffle(pool.slice(0, count));
}
function startPractice(opts) {
  const qs = pickQs(opts); if (!qs.length) { ask("No questions match that filter yet. Try another mode or section.", "OK"); return; }
  P = { qs, i: 0, st: qs.map(q => ({ order: shuffle([0, 1, 2, 3]), pick: null })), from: opts.from || "", right: 0 };
  if (location.hash !== "#practice") location.hash = "#practice"; else render();
}
VIEWS.practice = sid => {
  if (P && !sid) {
    if (P.i >= P.qs.length) {
      const miss = P.qs.filter((q, i) => P.st[i].pick !== q.a);
      return `<h1>Session done: ${P.right}/${P.qs.length}</h1><div class="sheet">${miss.length ? `<h3 style="margin-top:0">Review these</h3><ul>${miss.map(q => `<li><span class="tag">${q.t}</span> ${md(q.q)} <br><span class="small muted">Answer: ${md(q.o[q.a])}</span></li>`).join("")}</ul>` : "<p>Clean sheet. Every one correct.</p>"}
      <div class="row"><button class="btn pri" id="again">Another 10 like these</button><button class="btn" id="newset">New practice set</button>${P.from ? `<a class="btn" href="#${P.from}">Back to lesson</a>` : ""}</div></div>`;
    }
    const q = P.qs[P.i], st = P.st[P.i];
    return `<div class="row" style="justify-content:space-between"><h1 style="margin:0">Practice</h1><span class="tag">${P.i + 1} / ${P.qs.length} · ${P.right} right</span></div>
    <div class="bar" style="margin:12px 0 18px"><i style="width:${100 * P.i / P.qs.length}%"></i></div>
    <div class="sheet" id="qbox">${qHTML(q, st)}</div><div class="row">${st.pick != null ? `<button class="btn pri" id="pnext">${P.i + 1 < P.qs.length ? "Next question" : "See results"} →</button>` : '<span class="small muted">Pick an answer (keys 1–4 work too).</span>'}<button class="btn" id="pquit">End session</button></div>`;
  }
  const sel = sid || "";
  return `<h1>Practice</h1><p class="muted">${XQ().length} original questions, each tied to one blueprint task. Smart mode serves what you've missed and haven't seen first.</p>
  <div class="sheet"><div class="fields"><div><label for="psec">Section</label><select id="psec"><option value="">All ${X().short} sections</option>${XS().map(s => `<option value="${s.id}" ${s.id === sel ? "selected" : ""}>${s.id} · ${esc(s.name)} (${XQ().filter(q => q.sec === s.id).length})</option>`).join("")}</select></div>
  <div><label for="ptask">Task</label><select id="ptask"></select></div>
  <div><label for="pmode">Mode</label><select id="pmode"><option value="smart">Smart (weakest first)</option><option value="new">Unseen only</option><option value="missed">Missed last time</option><option value="all">Random</option></select></div>
  <div><label for="pcount">Questions</label><select id="pcount"><option>10</option><option>20</option><option>40</option></select></div></div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="pgo">Start</button></div></div>
  <div class="sheet"><h3 style="margin-top:0">Your record by section</h3>${XS().map(s => { const m = secMastery(s.id); return `<div class="secbar"><span>${s.id} · ${esc(s.name)}</span><div class="bar"><i style="width:${m.n ? 100 * m.ok / m.n : 0}%;background:${s.color}"></i></div><span class="small">${m.ok}/${m.n}</span></div>`; }).join("")}<p class="small muted">Bar = questions whose most recent answer was correct.</p></div>`;
};
AFTER.practice = sid => {
  if (P && !sid) {
    if (P.i >= P.qs.length) { $("#again").onclick = () => startPractice({ tasks: [...new Set(P.qs.map(q => q.t))], mode: "smart", count: 10, from: P.from }); $("#newset").onclick = () => { P = null; render(); }; return; }
    const q = P.qs[P.i], st = P.st[P.i];
    $$("#qbox .opt").forEach(b => (b.onclick = () => answerP(+b.dataset.o)));
    if ($("#pnext")) { $("#pnext").onclick = () => { P.i++; render(); }; $("#pnext").focus(); }
    $("#pquit").onclick = () => { P.qs = P.qs.slice(0, P.i + (st.pick != null ? 1 : 0)); P.st = P.st.slice(0, P.qs.length); P.i = P.qs.length; render(); };
    return;
  }
  P = null;
  const fill = () => { const s = $("#psec").value; const tasks = s ? SEC[s].tasks : XS().flatMap(x => x.tasks);
    $("#ptask").innerHTML = `<option value="">All tasks</option>` + tasks.map(([id, , d]) => `<option value="${id}">${id} · ${esc(d)}</option>`).join(""); };
  fill(); $("#psec").onchange = fill;
  $("#pgo").onclick = () => { const t = $("#ptask").value; startPractice({ sec: $("#psec").value || null, tasks: t ? [t] : null, mode: $("#pmode").value, count: +$("#pcount").value }); };
};
function answerP(o) { const q = P.qs[P.i], st = P.st[P.i]; if (st.pick != null) return; st.pick = o; const ok = o === q.a; if (ok) P.right++; record(q, ok); save(); render(); }

// ---------- XC() ----------
let K = null; // card session
const NEW_PER_DAY = 15;
function cardQueue(filter) {
  const due = shuffle(dueCards().filter(c => !filter || c.sec === filter));
  const doneL = new Set(XL().filter(l => lessonDone(l.id)).map(l => l.id));
  const fresh = XC().filter(c => !S.cards[c.id] && (!filter || c.sec === filter) && (doneL.has(c.lesson) || K && K.all)).slice(0, NEW_PER_DAY);
  return due.concat(fresh);
}
VIEWS.cards = () => {
  if (K && K.q.length && K.i < K.q.length) {
    const c = K.q[K.i], st = S.cards[c.id];
    const lab = b => { const d = INT[Math.min(b, INT.length - 1)]; return d ? d + " day" + (d > 1 ? "s" : "") : "10 min"; };
    const b = st ? st.b : 0;
    return `<div class="row" style="justify-content:space-between"><h1 style="margin:0">Cards</h1><span class="tag">${K.i + 1} / ${K.q.length}${st ? " · box " + st.b : " · new"}</span></div>
    <div class="sheet card" id="card" style="margin-top:16px" tabindex="0" role="button" aria-label="Flip card"><div>${esc(c.term)}</div>${K.flip ? `<div class="back">${esc(c.def)}<div class="small muted" style="margin-top:8px">${esc(SEC[c.sec].name)} · <a href="#lesson-${c.lesson}">lesson ${c.lesson}</a></div></div>` : '<div class="small muted" style="margin-top:12px">Say the definition out loud, then tap to flip</div>'}</div>
    ${K.flip ? `<div class="grade"><button class="btn red" data-g="0">Again<small>10 min</small></button><button class="btn" data-g="1">Hard<small>${lab(Math.max(1, b))}</small></button><button class="btn pri" data-g="2">Good<small>${lab(b + 1)}</small></button><button class="btn" data-g="3">Easy<small>${lab(b + 2)}</small></button></div>` : ""}
    <div class="row" style="margin-top:16px;justify-content:center"><button class="btn" id="kend">End session</button></div>`;
  }
  const due = dueCards().length, seen = Object.keys(S.cards).length;
  const boxes = [0, 1, 2, 3, 4, 5, 6].map(b => XC().filter(c => S.cards[c.id] && S.cards[c.id].b === b).length);
  return `<h1>Cards</h1><p class="muted">${XC().length} terms, drawn from every lesson's key terms. Spaced repetition: each right answer pushes a card further out (1, 3, 7, 16, 35, 80 days); a miss brings it back today.</p>
  ${K && K.q.length ? `<div class="sheet next"><b>Session complete.</b> ${K.q.length} cards reviewed.</div>` : ""}
  <div class="sheet"><div class="stats" style="margin:0 0 14px"><div>Due now<b>${due}</b></div><div>In rotation<b>${seen}</b></div><div>Not started<b>${XC().length - seen}</b></div></div>
  <div class="fields"><div><label for="ksec">Section</label><select id="ksec"><option value="">All sections</option>${XS().map(s => `<option value="${s.id}">${s.id} · ${esc(s.name)}</option>`).join("")}</select></div>
  <div><label for="kall">New cards from</label><select id="kall"><option value="">Lessons I've completed</option><option value="1">All lessons (preview)</option></select></div></div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="kgo">Start review</button></div></div>
  <div class="sheet"><h3 style="margin-top:0">Boxes</h3>${boxes.map((n, b) => `<div class="secbar"><span>Box ${b}${b === 0 ? " (learning)" : ""}</span><div class="bar"><i style="width:${seen ? 100 * n / seen : 0}%"></i></div><span class="small">${n}</span></div>`).join("")}</div>`;
};
AFTER.cards = () => {
  if (K && K.q.length && K.i < K.q.length) {
    const flip = () => { K.flip = true; render(); };
    if (!K.flip) { $("#card").onclick = flip; $("#card").onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } }; $("#card").focus(); }
    $$(".grade button").forEach(b => (b.onclick = () => gradeCard(+b.dataset.g)));
    $("#kend").onclick = () => { K.q = K.q.slice(0, K.i); render(); };
    return;
  }
  $("#kgo").onclick = () => { K = { all: !!$("#kall").value }; K.q = cardQueue($("#ksec").value || null); K.i = 0; K.flip = false;
    if (!K.q.length) { K = null; ask("Nothing due right now. Complete a lesson to unlock its cards, or choose 'All lessons' to preview.", "OK"); return; } render(); };
};
function gradeCard(g) {
  const c = K.q[K.i], st = S.cards[c.id] || { b: 0 }; let b = st.b, due;
  if (g === 0) { b = 0; due = now() + 10 * 6e4; K.q.push(c); }
  else { b = g === 1 ? Math.max(1, b) : g === 2 ? b + 1 : b + 2; b = Math.min(b, INT.length - 1); due = now() + INT[b] * DAY * (g === 1 ? 0.6 : 1); }
  S.cards[c.id] = { b, due, t: now() }; save(); K.i++; K.flip = false; render();
}

// ---------- MOCK ----------
const MODES = { sprint: { name: "Sprint", f: 25 / 165 }, half: { name: "Half-length", f: 0.5 }, full: { name: "Full-length", f: 1 } };
let M = null, timerId = null;
try { const x = JSON.parse(localStorage.getItem(KEY + "-mock")); if (x && x.ids && x.ids.every(id => QBY[id])) M = x; } catch (e) {}
const saveM = () => { try { M ? localStorage.setItem(KEY + "-mock", JSON.stringify(M)) : localStorage.removeItem(KEY + "-mock"); } catch (e) {} };
const XM = () => S.mocks.filter(m => (m.exam || "core") === EX);
function mockUse() { const u = {}; S.mocks.forEach(m => (m.ids || []).forEach(id => (u[id] = (u[id] || 0) + 1))); return u; }
function buildMock(mode) {
  const f = MODES[mode].f; let ids = [];
  XS().forEach(s => { const n = Math.max(2, Math.round(s.q * f)); const byT = {};
    const used = mockUse(); shuffle(XQ().filter(q => q.sec === s.id)).sort((a, b) => (used[b.id] || 0) - (used[a.id] || 0)).forEach(q => (byT[q.t] = byT[q.t] || []).push(q));
    const lists = shuffle(Object.values(byT)), out = []; let k = 0;
    for (let level = 0; out.length < n && lists.some(l => l.length); level++) { // fill from never-used first, then least-used
      while (out.length < n && lists.some(l => l.length && (used[l[l.length - 1].id] || 0) <= level)) { const l = lists[k++ % lists.length]; if (l.length && (used[l[l.length - 1].id] || 0) <= level) out.push(l.pop()); } }
    ids = ids.concat(out.map(q => q.id)); });
  ids = shuffle(ids); const mins = Math.round(ids.length * X().minutes / X().scored);
  M = { id: "m" + now(), exam: EX, mode, ids, ord: ids.map(() => shuffle([0, 1, 2, 3])), ans: ids.map(() => null), flag: ids.map(() => false), i: 0, start: now(), end: now() + mins * 6e4, mins }; saveM();
}
const fmtT = ms => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000); return Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
VIEWS.mock = () => {
  if (M && M.exam && M.exam !== EX) setEx(M.exam);
  if (M && M.done) {
    const r = M.res; const p = Math.round(100 * r.c / r.n);
    return `<h1>Mock result: ${p}%</h1><p class="muted">${r.c} of ${r.n} correct · ${MODES[M.mode].name} · ${fmtT(r.used)} used of ${M.mins} min</p>
    <div class="sheet"><h3 style="margin-top:0">By section</h3>${XS().map(s => { const x = r.sec[s.id] || [0, 0]; return `<div class="secbar"><span>${s.id} · ${esc(s.name)}</span><div class="bar"><i style="width:${x[1] ? 100 * x[0] / x[1] : 0}%;background:${s.color}"></i></div><span class="small">${x[0]}/${x[1]}</span></div>`; }).join("")}
    <p class="small muted" style="margin-top:12px">${readiness(p)}</p></div>
    <div class="sheet"><h3 style="margin-top:0">Review</h3>${M.ids.map((id, i) => { const q = QBY[id], a = M.ans[i]; const ok = a === q.a;
      return `<details ${ok ? "" : "open"} style="border-bottom:1px solid var(--line);padding:8px 0"><summary><b style="color:${ok ? "var(--ok)" : "var(--red)"}">${ok ? "✓" : "✗"}</b> Q${i + 1} <span class="tag">${q.t}</span> ${md(q.q.length > 110 ? q.q.slice(0, 107) + "…" : q.q)}</summary>
      <p style="margin-top:8px">${md(q.q)}</p><p class="small">Your answer: ${a == null ? "<i>none</i>" : md(q.o[a])}<br>Correct: <b>${md(q.o[q.a])}</b></p><p class="small muted">${md(q.e)} ${repBtn(q.id)}</p></details>`; }).join("")}
    <div class="row" style="margin-top:14px"><button class="btn pri" id="mnew">Back to mock exams</button></div></div>`;
  }
  if (M) {
    const q = QBY[M.ids[M.i]];
    return `<div class="row" style="justify-content:space-between"><span class="tag">Q ${M.i + 1} / ${M.ids.length} · ${M.ans.filter(a => a != null).length} answered</span><span class="timer" id="timer">${fmtT(M.end - now())}</span></div>
    <div class="sheet" id="mbox" style="margin-top:12px"><p class="q">${md(q.q)}</p><div class="opts">${M.ord[M.i].map((oi, k) => `<button class="opt ${M.ans[M.i] === oi ? "pick" : ""}" data-o="${oi}"><span class="l">${L[k]}</span><span>${md(q.o[oi])}</span></button>`).join("")}</div></div>
    <div class="row"><button class="btn" id="mprev" ${M.i ? "" : "disabled"}>← Prev</button><button class="btn pri" id="mnext" ${M.i < M.ids.length - 1 ? "" : "disabled"}>Next →</button><button class="btn ${M.flag[M.i] ? "red" : ""}" id="mflag">${M.flag[M.i] ? "Flagged" : "Flag for review"}</button><button class="btn red" id="msub" style="margin-left:auto">Submit exam</button></div>
    <details class="sheet" style="margin-top:16px"><summary>Question navigator</summary><div class="nav-grid">${M.ids.map((_, i) => `<button data-i="${i}" class="${M.ans[i] != null ? "ans" : ""} ${M.flag[i] ? "flag" : ""} ${i === M.i ? "cur" : ""}">${i + 1}</button>`).join("")}</div><p class="small muted">Blue = answered · red underline = flagged</p></details>`;
  }
  return `<h1>Mock exam</h1><p class="muted">Timed, no feedback until you submit, questions drawn to the ${X().short} blueprint's section weights and spread across tasks. Same pace as the real exam (about 65 seconds a question). Each new mock draws first from questions you haven't seen in a mock: ${(() => { const u = mockUse(); return XQ().filter(q => !u[q.id]).length; })()} of ${XQ().length} are still unused, enough for two full-length forms without repeats.</p>
  <div class="grid">${Object.entries(MODES).map(([k, m]) => { const n = XS().reduce((a, s) => a + Math.max(2, Math.round(s.q * m.f)), 0);
    return `<div class="sheet"><h3 style="margin-top:0">${m.name}</h3><p><b>${n}</b> questions · <b>${Math.round(n * X().minutes / X().scored)}</b> minutes</p><button class="btn ${k === "half" ? "pri" : ""}" data-m="${k}">Start ${m.name.toLowerCase()}</button></div>`; }).join("")}</div>
  <div class="sheet"><h3 style="margin-top:0">History</h3>${XM().length ? `<div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Type</th><th>Score</th><th>Weakest section</th></tr></thead><tbody>${XM().slice().reverse().map(m => { const w = Object.entries(m.sec).filter(x => x[1][1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
    return `<tr><td>${new Date(m.t).toLocaleDateString()}</td><td>${MODES[m.mode].name}</td><td>${Math.round(100 * m.c / m.n)}% (${m.c}/${m.n})</td><td>${w ? esc(SEC[w[0]].name) : "—"}</td></tr>`; }).join("")}</tbody></table></div>` : '<p class="muted">No mocks yet.</p>'}
  <p class="small muted">${readiness(null)}</p></div>`;
};
function readiness(p) {
  const base = "ISM reports a scaled score (100–600, pass at 400) and does not publish how percent-correct maps to it. These are original questions, not real exam items, so treat your percentage as a trend line, not a prediction.";
  if (p == null) return base + " A sensible bar before booking: two full-length mocks at 75% or better, with no section below 65%.";
  return (p >= 75 ? "At or above the 75% working target. " : p >= 65 ? "Getting close. Focus the next week on the lowest sections. " : "Keep building. Lessons and smart practice on the weakest sections will move this fastest. ") + base;
}
AFTER.mock = () => {
  if (M && M.done) { $("#mnew").onclick = () => { M = null; saveM(); render(); }; return; }
  if (M) {
    const tick = () => { const left = M.end - now(); const el = $("#timer"); if (!el) return; el.textContent = fmtT(left); el.classList.toggle("low", left < 5 * 6e4); if (left <= 0) finishMock(); };
    timerId = setInterval(tick, 1000);
    $$("#mbox .opt").forEach(b => (b.onclick = () => { M.ans[M.i] = +b.dataset.o; saveM(); render(); }));
    $("#mprev").onclick = () => { M.i--; saveM(); render(); };
    $("#mnext").onclick = () => { M.i++; saveM(); render(); };
    $("#mflag").onclick = () => { M.flag[M.i] = !M.flag[M.i]; saveM(); render(); };
    $$(".nav-grid button").forEach(b => (b.onclick = () => { M.i = +b.dataset.i; saveM(); render(); }));
    $("#msub").onclick = async () => { const un = M.ans.filter(a => a == null).length, fl = M.flag.filter(Boolean).length;
      if (await ask(`Submit now?${un ? " " + un + " unanswered." : ""}${fl ? " " + fl + " flagged." : ""}`, "Submit")) finishMock(); };
    if (M.end - now() <= 0) finishMock();
    return;
  }
  $$("[data-m]").forEach(b => (b.onclick = () => { buildMock(b.dataset.m); render(); }));
};
function finishMock() {
  if (!M || M.done) return; clearInterval(timerId);
  const sec = {}; let c = 0;
  M.ids.forEach((id, i) => { const q = QBY[id]; const ok = M.ans[i] === q.a; if (ok) c++; sec[q.sec] = sec[q.sec] || [0, 0]; sec[q.sec][1]++; if (ok) sec[q.sec][0]++; if (M.ans[i] != null) record(q, ok); });
  M.res = { c, n: M.ids.length, sec, used: Math.min(now(), M.end) - M.start }; M.done = true;
  S.mocks.push({ id: M.id, exam: M.exam || "core", t: now(), mode: M.mode, c, n: M.ids.length, sec, ids: M.ids.slice() }); S.mocks.slice(0, -12).forEach(m => delete m.ids); save(); saveM(); render();
}

// ---------- MATH ----------
let MT = { tool: null, mode: "calc", drill: null, guess: "", checked: null };
VIEWS.math = id => {
  const tool = C.math.find(t => t.id === id);
  if (!tool) return `<h1>Math lab</h1><p class="muted">Every calculation the ${X().short} exam can throw at you, with a live calculator and endless randomized drills. Each shows its working step by step.</p>
  ${XS().filter(s => C.math.some(t => t.sec === s.id)).map(s => `<h2>${s.id} · ${esc(s.name)}</h2><div class="grid">${C.math.filter(t => t.sec === s.id).map(t => `<a class="sheet" style="text-decoration:none;color:var(--ink);display:block;margin:0" href="#math-${t.id}"><span class="tag">${t.task}</span><h3>${esc(t.title)}</h3><p class="small muted" style="margin:0">${esc(t.blurb)}</p></a>`).join("")}</div>`).join("")}`;
  if (MT.tool !== id) MT = { tool: id, mode: "calc", drill: null, guess: "", checked: null };
  const head = `<p class="small"><a href="#math">Math lab</a> / ${tool.task}</p><h1>${esc(tool.title)}</h1><p class="muted">${esc(tool.blurb)} <a href="#lesson-${tool.lesson}">Lesson ${tool.lesson}</a></p>
  <div class="seg" role="tablist"><button class="${MT.mode === "calc" ? "on" : ""}" data-mode="calc">Calculator</button><button class="${MT.mode === "drill" ? "on" : ""}" data-mode="drill">Drill me</button></div>`;
  if (MT.mode === "calc") {
    const v = Object.fromEntries(tool.inputs.map(([k, , d]) => [k, MT.vals && MT.vals[k] != null ? MT.vals[k] : d]));
    return head + `<div class="mgrid" style="margin-top:16px"><div class="sheet" style="margin:0"><div class="fields">${tool.inputs.map(([k, lab]) => `<div><label for="in-${k}">${esc(lab)}</label><input type="number" inputmode="decimal" step="any" id="in-${k}" data-k="${k}" value="${v[k]}"></div>`).join("")}</div></div><div class="out" id="mout"></div></div>`;
  }
  if (!MT.drill) MT.drill = tool.gen();
  const res = tool.calc(MT.drill);
  return head + `<div class="mgrid" style="margin-top:16px"><div class="sheet" style="margin:0"><h3 style="margin-top:0">Problem</h3><div class="kv">${tool.inputs.map(([k, lab]) => `<span class="muted">${esc(lab)}</span><b>${MT.drill[k].toLocaleString("en-US")}</b>`).join("")}</div>
  <h3>Find: ${esc(res.ask)}${res.unit ? " (" + res.unit + ")" : ""}</h3><div class="row"><input type="number" inputmode="decimal" step="any" id="guess" value="${esc(MT.guess)}" style="flex:1 1 160px" aria-label="Your answer"><button class="btn pri" id="chk">Check</button><button class="btn" id="newp">New problem</button></div>
  <p class="small muted">Within 1% counts as correct; round as you would on the exam.</p></div>
  <div class="out">${MT.checked == null ? '<p class="muted">Work it on paper first, then check. The full working appears here.</p>' : `<div class="big" style="color:${MT.checked ? "var(--ok)" : "var(--red)"}">${MT.checked ? "Correct" : "Not quite"}</div>${res.out.map(([a, b]) => `<div><span class="muted">${esc(a)}:</span> <b>${esc(b)}</b></div>`).join("")}<ol class="steps">${res.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`}</div></div>`;
};
AFTER.math = id => {
  const tool = C.math.find(t => t.id === id); if (!tool) return;
  $$("[data-mode]").forEach(b => (b.onclick = () => { MT.mode = b.dataset.mode; MT.checked = null; MT.guess = ""; render(); }));
  if (MT.mode === "calc") {
    const upd = () => { const v = {}; tool.inputs.forEach(([k]) => (v[k] = parseFloat($("#in-" + k).value) || 0)); MT.vals = v; const r = tool.calc(v);
      const hi = Math.max(0, r.out.findIndex(x => x[0] === tool.hero)); $("#mout").innerHTML = `<div class="muted small">${esc(r.out[hi][0])}</div><div class="big">${esc(r.out[hi][1])}</div>${r.out.filter((_, j) => j !== hi).map(([a, b]) => `<div><span class="muted">${esc(a)}:</span> <b>${esc(b)}</b></div>`).join("")}<ol class="steps">${r.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`; };
    $$("[id^=in-]").forEach(i => (i.oninput = upd)); upd(); return;
  }
  const check = () => { const g = parseFloat($("#guess").value); MT.guess = $("#guess").value; const a = tool.calc(MT.drill).answer; MT.checked = isFinite(g) && Math.abs(g - a) <= Math.max(0.011, Math.abs(a) * 0.01); render(); };
  $("#chk").onclick = check; $("#guess").onkeydown = e => { if (e.key === "Enter") check(); };
  $("#newp").onclick = () => { MT.drill = tool.gen(); MT.guess = ""; MT.checked = null; render(); };
};

// ---------- CASE ----------
const CS = {};
VIEWS.case = idx => {
  const i = idx === "" ? -1 : +idx;
  if (!(i >= 0 && C.cases[i])) return `<h1>The Kestrel case</h1><div class="sheet"><p>${esc(C.caseIntro[EX] || "")}</p><p class="small muted">Kestrel Measurement Co. and every person and supplier in it are fictional.</p></div>
  <div class="lesson-list sheet">${C.cases.map((c, k) => [c, k]).filter(([c]) => exOf(c.sec) === EX).map(([c, k], n) => { const done = c.qs.filter(q => S.q[q.id]).length; return `<a href="#case-${k}"><span class="chk ${done === c.qs.length ? "on" : ""}">${done === c.qs.length ? "✓" : ""}</span><span><b>Chapter ${n + 1}</b> · ${esc(c.title)}<br><span class="small muted">${esc(SEC[c.sec].name)} · ${c.qs.length} decisions</span></span><span class="small muted">${done}/${c.qs.length}</span></a>`; }).join("")}</div>`;
  const c = C.cases[i];
  const list = C.cases.map((_, k) => k).filter(k => exOf(C.cases[k].sec) === EX), pos = list.indexOf(i), pv = list[pos - 1], nx = list[pos + 1];
  return `<p class="small"><a href="#case">Kestrel case</a> / Chapter ${pos + 1}</p><article class="sheet lesson"><h1>${esc(c.title)}</h1><div class="qmeta"><span class="tag">${esc(SEC[c.sec].name)}</span></div>${c.story.map(p => `<p>${md(p)}</p>`).join("")}</article>
  ${c.qs.map((q, k) => { CS[q.id] = CS[q.id] || { order: shuffle([0, 1, 2, 3]), pick: null }; return `<div class="sheet" data-cq="${q.id}"><h3 style="margin-top:0">Decision ${k + 1}</h3>${qHTML(q, CS[q.id])}</div>`; }).join("")}
  <div class="row" style="justify-content:space-between">${pv != null ? `<a class="btn" href="#case-${pv}">← Chapter ${pos}</a>` : "<span></span>"}${nx != null ? `<a class="btn" href="#case-${nx}">Chapter ${pos + 2} →</a>` : `<a class="btn" href="#mock">Try a mock exam →</a>`}</div>`;
};
AFTER.case = idx => { $$("[data-cq]").forEach(box => { const q = QBY[box.dataset.cq]; box.querySelectorAll(".opt").forEach(b => (b.onclick = () => { const st = CS[q.id]; if (st.pick != null) return; st.pick = +b.dataset.o; record(q, st.pick === q.a); save(); box.innerHTML = box.querySelector("h3").outerHTML + qHTML(q, st); })); }); };

// ---------- GLOSSARY ----------
VIEWS.glossary = () => `<h1>Glossary</h1><p class="muted">${XC().length} terms from the lessons, each linked back to where it's taught.</p><input type="search" id="gq" placeholder="Search terms and definitions" aria-label="Search glossary"><dl class="terms sheet" id="gl" style="margin-top:14px"></dl>`;
AFTER.glossary = () => {
  const list = XC().slice().sort((a, b) => a.term.localeCompare(b.term));
  const draw = () => { const f = $("#gq").value.toLowerCase().trim(); const xs = list.filter(c => !f || (c.term + " " + c.def).toLowerCase().includes(f));
    $("#gl").innerHTML = xs.length ? xs.map(c => `<dt>${esc(c.term)} <a class="small" href="#lesson-${c.lesson}">${c.lesson}</a></dt><dd>${esc(c.def)}</dd>`).join("") : '<p class="muted">No matches.</p>'; };
  $("#gq").oninput = draw; draw();
};

// ---------- ABOUT ----------
VIEWS.about = () => `<h1>About this lab</h1>
<div class="sheet"><h2 style="margin-top:0">What it is</h2><p>A free, open study tool for ISM's CPSM certification, covering all three exams: <b>Supply Management Core</b>, <b>Supply Management Integration</b> and <b>Supply Management Leadership</b>. Lessons, questions, flashcards, case and math drills are original work written for this project. They are mapped to the task list and question counts in ISM's Certification Candidate Handbook (last updated August 2026), which reflects the updated CPSM exams ISM launched in fall 2026.</p>
<p><b>Not affiliated with ISM.</b> CPSM and Certified Professional in Supply Management are registered marks of the Institute for Supply Management. Nothing here is an ISM exam question or a reconstruction of one. ISM keeps exam content confidential and rotates exam forms; anyone selling "real exam questions" is selling brain dumps that break ISM's candidate rules. Before you book, confirm current exam details on ismworld.org.</p></div>
<div class="sheet"><h2 style="margin-top:0">Sources used to build it</h2><ul>
<li><a href="https://www.ismworld.org/globalassets/pub/docs/certification--handbook2.pdf" target="_blank" rel="noopener">ISM Certification Candidate Handbook (Aug 2026)</a>: blueprint sections, task numbers and question counts. Task descriptions are paraphrased.</li>
<li><a href="https://www.law.cornell.edu/ucc/2" target="_blank" rel="noopener">UCC Article 2 (Cornell LII)</a> and the <a href="https://uncitral.un.org/en/texts/salegoods/conventions/sale_of_goods/cisg" target="_blank" rel="noopener">CISG (UNCITRAL)</a> for contract law points.</li>
<li><a href="https://webarchive.library.unt.edu/web/20161018225651/http://www.acq.osd.mil/dpap/cpic/cp/contract_pricing_reference_guides.html" target="_blank" rel="noopener">Contract Pricing Reference Guides</a> (U.S. government, public domain) for price/cost analysis and learning curves.</li>
<li><a href="https://www.bls.gov/ppi/" target="_blank" rel="noopener">BLS Producer Price Index</a> for index-based pricing.</li>
<li>Further reading, linked only (non-commercial licenses): <a href="https://uark.pressbooks.pub/introscm" target="_blank" rel="noopener">Introduction to Supply Chain Management</a> (CC BY-NC) and <a href="https://ecampusontario.pressbooks.pub/procurement2021/" target="_blank" rel="noopener">Procurement in the Supply Chain World</a> (CC BY-NC-SA). Their text was not copied or used to generate this content.</li></ul>
<p class="small muted">Version ${C.version}. This project's own content is offered under CC BY-SA 4.0 and its code under the MIT license. It is study material, not legal or financial advice.</p></div>
<div class="sheet"><h2 style="margin-top:0">Reported problems</h2><div id="replist"></div><div class="row" style="margin-top:10px"><button class="btn" id="repcopy">Copy report list</button></div><p class="small muted">Use "Report a problem" under any answered question. Paste the copied list into a chat with Claude to get fixes in the next version.</p></div>
<div class="sheet"><h2 style="margin-top:0">Your progress</h2><p id="sync2"></p>
<div class="row"><button class="btn" id="exp">Copy progress code</button><button class="btn red" id="reset">Reset all progress</button></div>
<label for="imp" style="margin-top:14px">Paste a progress code from another device to merge it in</label><textarea id="imp" rows="3"></textarea><div class="row" style="margin-top:8px"><button class="btn" id="impb">Merge progress</button><span class="small muted" id="impmsg"></span></div></div>`;
AFTER.about = () => {
  const reps = Object.entries(S.reports).filter(([id, r]) => !r.off && QBY[id]);
  $("#replist").innerHTML = reps.length ? `<ul>${reps.map(([id, r]) => `<li><span class="tag">${id}</span> <span class="tag">${QBY[id].t}</span> ${esc(r.note)} <button class="linkbtn" data-unrep="${id}">Remove</button></li>`).join("")}</ul>` : '<p class="muted">No reports yet.</p>';
  $$("[data-unrep]").forEach(b => (b.onclick = () => { S.reports[b.dataset.unrep] = { off: true, t: now() }; save(); render(); }));
  $("#repcopy").onclick = async () => { const txt = reps.length ? `CPSM study lab ${C.version} problem reports:\n` + reps.map(([id, r]) => `- ${id} (${QBY[id].t}): ${r.note}\n  Q: ${QBY[id].q}`).join("\n") : "No reports.";
    try { await navigator.clipboard.writeText(txt); $("#repcopy").textContent = "Copied"; } catch (e) { $("#imp").value = txt; $("#impmsg").textContent = "Clipboard blocked; the report list is in the progress box below."; } };
  $("#sync2").textContent = sync === "cloud" ? "Progress syncs to your Claude account, so it follows you across devices when you open this page in Claude." : "Progress is saved in this browser. When this page is opened as a Claude artifact while signed in, it also syncs to your account. Otherwise, use the progress code below to move between devices.";
  $("#exp").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); $("#impmsg").textContent = "Copied."; } catch (e) { $("#imp").value = JSON.stringify(S); $("#impmsg").textContent = "Clipboard blocked; the code is in the box above. Select and copy it."; } };
  $("#impb").onclick = () => { try { const x = JSON.parse($("#imp").value); if (!x || !x.v) throw 0; S = merge(S, x); save(); $("#impmsg").textContent = "Merged."; } catch (e) { $("#impmsg").textContent = "That doesn't look like a progress code."; } };
  $("#reset").onclick = async () => { if (await ask("Erase all lessons, answers, cards and mock history on this device and in your synced copy?", "Erase")) { S = blank(); M = null; saveM(); save(); render(); } };
};

// ---------- keyboard ----------
document.addEventListener("keydown", e => {
  if (e.target.matches("input,textarea,select") || $("#dlg").classList.contains("on")) { if (e.key === "Escape") closeDlg(false); return; }
  const k = e.key;
  if (current === "practice" && P && P.i < P.qs.length) { const st = P.st[P.i];
    if (st.pick == null && "1234".includes(k)) answerP(st.order[+k - 1]); else if (st.pick != null && (k === "Enter" || k === "ArrowRight")) { P.i++; render(); } }
  else if (current === "cards" && K && K.i < K.q.length && K.flip && "1234".includes(k)) gradeCard(+k - 1);
  else if (current === "mock" && M && !M.done) { if (k === "ArrowRight" && M.i < M.ids.length - 1) { M.i++; saveM(); render(); } else if (k === "ArrowLeft" && M.i > 0) { M.i--; saveM(); render(); } else if ("1234".includes(k)) { M.ans[M.i] = M.ord[M.i][+k - 1]; saveM(); render(); } }
});

// ---------- boot ----------
shell();
window.addEventListener("hashchange", route);
route();
initCloud();
}
