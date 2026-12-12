// Math lab tools for the Leadership exam. Same shape as src/math.js.
(function () {
  const r = (a, b, s = 1) => Math.round((a + Math.random() * (b - a)) / s) * s;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const $ = (n, d = 0) => (n < 0 ? "−$" : "$") + Math.abs(Number(n)).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const n0 = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  const n2 = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  CPSM.math.push(
  { id: "variance", sec: "LA", task: "3-A-3", lesson: "LA3", hero: "Total variance", title: "Budget variance: price vs. volume",
    blurb: "Split a material variance into the part supply management owns (price) and the part demand drives (volume).",
    inputs: [["bq", "Budgeted quantity", 10000], ["bp", "Budgeted price ($)", 20], ["aq", "Actual quantity", 11000], ["ap", "Actual price ($)", 21]],
    gen: () => { const bq = r(2000, 50000, 500), bp = r(5, 120, 0.5); return { bq, bp, aq: Math.round(bq * r(80, 120, 1) / 100), ap: +(bp * r(90, 112, 1) / 100).toFixed(2) }; },
    calc: v => { const pv = (v.ap - v.bp) * v.aq, vv = (v.aq - v.bq) * v.bp, tot = v.ap * v.aq - v.bp * v.bq, lab = x => x > 0 ? " unfavorable" : x < 0 ? " favorable" : "";
      return { answer: pv, ask: "Price variance ($, positive = unfavorable)", unit: "$",
        out: [["Total variance", $(tot) + lab(tot)], ["Price variance", $(pv) + lab(pv)], ["Volume variance", $(vv) + lab(vv)]],
        steps: [`Price variance = (${v.ap} − ${v.bp}) × ${n0(v.aq)} = ${$(pv)}`, `Volume variance = (${n0(v.aq)} − ${n0(v.bq)}) × ${v.bp} = ${$(vv)}`, `Check: ${$(pv)} + ${$(vv)} = ${$(tot)} (actual ${$(v.ap * v.aq)} − budget ${$(v.bp * v.bq)})`] }; } },

  { id: "procroi", sec: "LB", task: "3-B-3", lesson: "LB1", hero: "Procurement ROI", title: "Procurement ROI",
    blurb: "Validated hard savings over the cost of the function. Avoidance is shown separately.",
    inputs: [["sav", "Validated hard savings ($)", 9600000], ["avoid", "Cost avoidance ($)", 4000000], ["cost", "Supply function cost ($)", 3200000]],
    gen: () => ({ sav: r(1, 30, 0.1) * 1e6, avoid: r(0, 10, 0.1) * 1e6, cost: r(0.5, 8, 0.1) * 1e6 }),
    calc: v => { const roi = v.sav / v.cost;
      return { answer: roi, ask: "Hard-savings ROI (x : 1)", unit: "", out: [["Procurement ROI", n2(roi, 2) + " : 1"], ["Including avoidance (label it)", n2((v.sav + v.avoid) / v.cost, 2) + " : 1"]],
        steps: [`ROI = ${$(v.sav)} ÷ ${$(v.cost)} = ${n2(roi)} : 1`, "Report avoidance, working capital and risk value alongside, clearly labeled, not folded into hard savings."] }; } },

  { id: "turnover", sec: "LC", task: "3-C-4", lesson: "LC2", hero: "Turnover rate", title: "Turnover rate and cost",
    blurb: "Separations over average headcount, and what replacing people costs.",
    inputs: [["start", "Headcount at start of year", 38], ["end", "Headcount at end of year", 42], ["sep", "Separations during the year", 6], ["sal", "Average salary ($)", 90000], ["rc", "Replacement cost (% of salary)", 50]],
    gen: () => { const s = r(8, 120); return { start: s, end: s + r(-5, 8), sep: r(1, Math.max(2, Math.round(s / 4))), sal: r(55, 160, 5) * 1000, rc: pick([30, 50, 75, 100]) }; },
    calc: v => { const avg = (v.start + v.end) / 2, t = v.sep / avg, c = v.sep * v.sal * v.rc / 100;
      return { answer: t * 100, ask: "Annual turnover rate (%)", unit: "%", out: [["Turnover rate", n2(t * 100, 1) + "%"], ["Average headcount", n2(avg, 1)], ["Estimated replacement cost", $(c)]],
        steps: [`Average headcount = (${v.start} + ${v.end}) ÷ 2 = ${n2(avg, 1)}`, `Turnover = ${v.sep} ÷ ${n2(avg, 1)} = ${n2(t * 100, 1)}%`, `Cost ≈ ${v.sep} × ${$(v.sal)} × ${v.rc}% = ${$(c)}`] }; } },

  { id: "techcase", sec: "LD", task: "3-D-1", lesson: "LD1", hero: "Payback", title: "Technology business case",
    blurb: "One-time cost, annual benefit and annual running cost over the evaluation period (undiscounted).",
    inputs: [["inv", "One-time implementation cost ($)", 600000], ["ben", "Annual benefit ($)", 450000], ["run", "Annual running cost ($)", 150000], ["yrs", "Evaluation period (years)", 5]],
    gen: () => ({ inv: r(50, 2000, 10) * 1000, ben: r(30, 900, 10) * 1000, run: r(10, 300, 5) * 1000, yrs: pick([3, 4, 5]) }),
    calc: v => { const net = v.ben - v.run, pb = net > 0 ? v.inv / net : Infinity, tc = v.inv + v.run * v.yrs, tb = v.ben * v.yrs, roi = (tb - tc) / tc;
      return { answer: isFinite(pb) ? pb : 0, ask: "Payback (years)", unit: "yrs", out: [["Payback", isFinite(pb) ? n2(pb, 1) + " years" : "Never (no net benefit)"], ["Annual net benefit", $(net)], ["ROI over " + v.yrs + " years", n2(roi * 100, 0) + "%"]],
        steps: [`Net annual benefit = ${$(v.ben)} − ${$(v.run)} = ${$(net)}`, `Payback = ${$(v.inv)} ÷ ${$(net)} = ${isFinite(pb) ? n2(pb, 2) : "n/a"} years`, `ROI = (${$(tb)} − ${$(tc)}) ÷ ${$(tc)} = ${n2(roi * 100, 0)}%`, "A full case discounts cash flows (NPV) and adds risk and adoption assumptions."] }; } },

  { id: "riskev", sec: "LE", task: "3-E-2", lesson: "LE1", hero: "Net benefit of mitigation", title: "Is the mitigation worth it?",
    blurb: "Compare expected annual loss before and after mitigation with what the mitigation costs.",
    inputs: [["p0", "Annual probability before (%)", 10], ["imp", "Impact if it happens ($)", 4000000], ["p1", "Annual probability after (%)", 2], ["cost", "Annual mitigation cost ($)", 150000]],
    gen: () => { const p0 = r(3, 40); return { p0, imp: r(0.2, 20, 0.1) * 1e6, p1: Math.max(0.5, +(p0 * r(10, 70, 5) / 100).toFixed(1)), cost: r(20, 900, 10) * 1000 }; },
    calc: v => { const e0 = v.p0 / 100 * v.imp, e1 = v.p1 / 100 * v.imp, nb = e0 - e1 - v.cost;
      return { answer: nb, ask: "Net annual benefit of mitigating ($)", unit: "$", out: [["Net benefit of mitigation", $(nb)], ["Expected loss before", $(e0)], ["Expected loss after", $(e1)], ["Decision", nb > 0 ? "Mitigate: it pays for itself" : "Weak on value; mitigate only if remaining risk exceeds tolerance"]],
        steps: [`Before = ${v.p0}% × ${$(v.imp)} = ${$(e0)}`, `After = ${v.p1}% × ${$(v.imp)} = ${$(e1)}`, `Net = ${$(e0)} − ${$(e1)} − ${$(v.cost)} = ${$(nb)}`] }; } },

  { id: "scope3", sec: "LF", task: "3-F-3", lesson: "LF2", hero: "Total emissions", title: "Spend-based Scope 3 estimate",
    blurb: "Category spend times an emission factor. A first-pass estimate to find hotspots.",
    inputs: [["s1", "Metals spend ($)", 8000000], ["f1", "Metals factor (kg CO₂e per $)", 0.9], ["s2", "Plastics spend ($)", 5000000], ["f2", "Plastics factor", 0.7], ["s3", "Services spend ($)", 3000000], ["f3", "Services factor", 0.2]],
    gen: () => ({ s1: r(1, 20, 0.5) * 1e6, f1: pick([0.6, 0.8, 0.9, 1.1]), s2: r(1, 15, 0.5) * 1e6, f2: pick([0.4, 0.6, 0.7, 0.9]), s3: r(0.5, 10, 0.5) * 1e6, f3: pick([0.1, 0.15, 0.2, 0.3]) }),
    calc: v => { const e = [v.s1 * v.f1, v.s2 * v.f2, v.s3 * v.f3].map(x => x / 1000), t = e[0] + e[1] + e[2], names = ["Metals", "Plastics", "Services"], top = names[e.indexOf(Math.max(...e))];
      return { answer: t, ask: "Total emissions (t CO₂e)", unit: "t", out: [["Total emissions", n0(t) + " t CO₂e"], ["Metals", n0(e[0]) + " t"], ["Plastics", n0(e[1]) + " t"], ["Services", n0(e[2]) + " t"], ["Biggest hotspot", top]],
        steps: [`Metals = ${$(v.s1)} × ${v.f1} kg ÷ 1,000 = ${n0(e[0])} t`, `Plastics = ${$(v.s2)} × ${v.f2} ÷ 1,000 = ${n0(e[1])} t`, `Services = ${$(v.s3)} × ${v.f3} ÷ 1,000 = ${n0(e[2])} t`, "Spend-based factors are rough; supplier-specific data improves accuracy and shows real reductions."] }; } }
  );
})();
