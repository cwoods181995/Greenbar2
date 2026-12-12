// Math lab tools for the Integration exam. Same shape as src/math.js.
(function () {
  const r = (a, b, s = 1) => Math.round((a + Math.random() * (b - a)) / s) * s;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const $ = (n, d = 2) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const n0 = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  const n2 = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (n, d = 1) => n2(n * 100, d) + "%";
  // inverse standard normal (Acklam's rational approximation), for service level -> z
  const zOf = p => { const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const q0 = 0.02425; let q, x; if (p < q0) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p <= 1 - q0) { q = p - 0.5; const t = q * q; x = (((((a[0] * t + a[1]) * t + a[2]) * t + a[3]) * t + a[4]) * t + a[5]) * q / (((((b[0] * t + b[1]) * t + b[2]) * t + b[3]) * t + b[4]) * t + 1); }
    else { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); } return x; };
  CPSM.math.push(
  { id: "smooth", sec: "IB", task: "2-B-2", lesson: "IB1", hero: "Next forecast", title: "Exponential smoothing",
    blurb: "The new forecast moves a fraction α of the way toward the last actual.",
    inputs: [["f", "Last period's forecast", 500], ["a", "Last period's actual demand", 560], ["al", "Smoothing constant α (0–1)", 0.2]],
    gen: () => ({ f: r(100, 2000, 10), a: r(100, 2000, 10), al: pick([0.1, 0.2, 0.3, 0.4, 0.5]) }),
    calc: v => { const nf = v.f + v.al * (v.a - v.f);
      return { answer: nf, ask: "Next period's forecast", unit: "units", out: [["Next forecast", n2(nf, 1)], ["Error last period", n0(v.a - v.f)]],
        steps: [`Error = actual − forecast = ${v.a} − ${v.f} = ${v.a - v.f}`, `Next = ${v.f} + ${v.al} × ${v.a - v.f} = ${n2(nf, 1)}`, "Higher α reacts faster but follows noise; lower α is smoother but lags."] }; } },

  { id: "fcerr", sec: "IC", task: "2-C-5", lesson: "IC2", hero: "MAD", title: "Forecast accuracy: MAD, MAPE, bias, tracking signal",
    blurb: "Four periods of actuals and forecasts. Error = actual − forecast.",
    inputs: [["a1", "Actual, period 1", 100], ["f1", "Forecast, period 1", 90], ["a2", "Actual, period 2", 120], ["f2", "Forecast, period 2", 110], ["a3", "Actual, period 3", 90], ["f3", "Forecast, period 3", 100], ["a4", "Actual, period 4", 110], ["f4", "Forecast, period 4", 100]],
    gen: () => { const o = {}; for (let i = 1; i <= 4; i++) { const a = r(60, 200, 5); o["a" + i] = a; o["f" + i] = a + r(-25, 25, 5); } return o; },
    calc: v => { const e = [1, 2, 3, 4].map(i => v["a" + i] - v["f" + i]); const mad = e.reduce((s, x) => s + Math.abs(x), 0) / 4, bias = e.reduce((s, x) => s + x, 0) / 4,
        mape = [1, 2, 3, 4].reduce((s, i) => s + Math.abs(e[i - 1]) / (v["a" + i] || 1), 0) / 4, ts = mad ? e.reduce((s, x) => s + x, 0) / mad : 0;
      return { answer: mad, ask: "Mean absolute deviation", unit: "units",
        out: [["MAD", n2(mad)], ["MAPE", pct(mape)], ["Bias (mean error)", n2(bias) + (bias > 0 ? " (under-forecasting)" : bias < 0 ? " (over-forecasting)" : "")], ["Tracking signal", n2(ts) + (Math.abs(ts) > 4 ? ": outside ±4, investigate" : "")]],
        steps: [`Errors: ${e.join(", ")}`, `MAD = (${e.map(Math.abs).join(" + ")}) ÷ 4 = ${n2(mad)}`, `Bias = (${e.join(" + ")}) ÷ 4 = ${n2(bias)}`, `Tracking signal = sum of errors ÷ MAD = ${e.reduce((s, x) => s + x, 0)} ÷ ${n2(mad)} = ${n2(ts)}`] }; } },

  { id: "eoq", sec: "IE", task: "2-E-1", lesson: "IE1", hero: "EOQ", title: "Economic order quantity",
    blurb: "The order size where annual ordering cost equals annual carrying cost.",
    inputs: [["D", "Annual demand (units)", 12000], ["S", "Cost per order ($)", 90], ["c", "Unit cost ($)", 25], ["i", "Carrying rate (% of value per year)", 24]],
    gen: () => ({ D: r(1000, 50000, 500), S: r(20, 250, 5), c: r(2, 150, 1), i: pick([15, 20, 24, 25, 30]) }),
    calc: v => { const H = v.c * v.i / 100, q = Math.sqrt(2 * v.D * v.S / H), n = v.D / q;
      return { answer: q, ask: "EOQ (units)", unit: "units",
        out: [["EOQ", n0(q) + " units"], ["Carrying cost per unit-year (H)", $(H)], ["Orders per year", n2(n, 1)], ["Annual ordering cost", $(n * v.S, 0)], ["Annual carrying cost", $(q / 2 * H, 0)]],
        steps: [`H = unit cost × carrying rate = ${v.c} × ${v.i}% = ${$(H)}`, `EOQ = √(2 × ${n0(v.D)} × ${v.S} ÷ ${n2(H)}) = ${n2(q, 1)}`, "At EOQ the two annual costs are equal."] }; } },

  { id: "ssrop", sec: "IE", task: "2-E-2", lesson: "IE2", hero: "Reorder point", title: "Safety stock and reorder point",
    blurb: "Buffer for demand variability over the lead time, at a chosen cycle service level.",
    inputs: [["d", "Average daily demand", 40], ["sd", "Std. deviation of daily demand", 12], ["lt", "Lead time (days)", 9], ["sl", "Cycle service level (%)", 95]],
    gen: () => ({ d: r(5, 300, 5), sd: r(2, 60, 1), lt: pick([4, 9, 16, 25, 36]), sl: pick([90, 95, 97.5, 99]) }),
    calc: v => { const z = zOf(v.sl / 100), ss = z * v.sd * Math.sqrt(v.lt), rop = v.d * v.lt + ss;
      return { answer: rop, ask: "Reorder point (units)", unit: "units",
        out: [["Reorder point", n0(rop) + " units"], ["z for " + v.sl + "%", n2(z)], ["Safety stock", n2(ss, 1) + " units"], ["Lead-time demand", n0(v.d * v.lt) + " units"]],
        steps: [`z(${v.sl}%) = ${n2(z, 3)} (tables round 95% to 1.65)`, `SS = z × σ × √LT = ${n2(z)} × ${v.sd} × √${v.lt} = ${n2(ss, 1)}`, `ROP = ${v.d} × ${v.lt} + ${n2(ss, 1)} = ${n2(rop, 1)}`] }; } },

  { id: "turns", sec: "IE", task: "2-E-1", lesson: "IE1", hero: "Days of supply", title: "Inventory turns and days of supply",
    blurb: "How fast inventory moves, and how many days of usage it covers.",
    inputs: [["cogs", "Annual COGS ($)", 36000000], ["inv", "Average inventory ($)", 6000000]],
    gen: () => ({ cogs: r(5, 200, 1) * 1e6, inv: r(1, 40, 0.5) * 1e6 }),
    calc: v => { const t = v.cogs / v.inv, dos = 365 / t;
      return { answer: dos, ask: "Days of supply", unit: "days", out: [["Days of supply", n2(dos, 1) + " days"], ["Inventory turns", n2(t, 2) + " per year"]],
        steps: [`Turns = COGS ÷ average inventory = ${$(v.cogs, 0)} ÷ ${$(v.inv, 0)} = ${n2(t)}`, `Days of supply = 365 ÷ turns = ${n2(dos, 1)}`] }; } },

  { id: "cpk", sec: "IF", task: "2-F-2", lesson: "IF2", hero: "Cpk", title: "Process capability (Cp, Cpk)",
    blurb: "Is the process spread narrow enough, and centered enough, for the specification?",
    inputs: [["lsl", "Lower spec limit", 9.94], ["usl", "Upper spec limit", 10.06], ["mu", "Process mean", 10.02], ["sg", "Process standard deviation", 0.01]],
    gen: () => { const nom = pick([5, 10, 25, 50]), tol = pick([0.05, 0.06, 0.1, 0.2]); const sg = +(tol / r(2, 6, 0.5)).toFixed(4); return { lsl: +(nom - tol).toFixed(3), usl: +(nom + tol).toFixed(3), mu: +(nom + r(-0.5, 0.5, 0.1) * tol).toFixed(4), sg }; },
    calc: v => { const cp = (v.usl - v.lsl) / (6 * v.sg), cpk = Math.min(v.usl - v.mu, v.mu - v.lsl) / (3 * v.sg);
      return { answer: cpk, ask: "Cpk", unit: "", out: [["Cpk", n2(cpk)], ["Cp", n2(cp)], ["Read", cpk >= 1.33 ? "Capable (≥ 1.33)" : cpk >= 1 ? "Marginal (1.0–1.33)" : "Not capable (< 1.0)"]],
        steps: [`Cp = (USL − LSL) ÷ 6σ = ${n2(v.usl - v.lsl, 4)} ÷ ${n2(6 * v.sg, 4)} = ${n2(cp)}`, `Cpk = min(${n2(v.usl - v.mu, 4)}, ${n2(v.mu - v.lsl, 4)}) ÷ ${n2(3 * v.sg, 4)} = ${n2(cpk)}`, cp - cpk > 0.05 ? "Cpk < Cp: the process is off-center; recentering would help." : "Process is well centered."] }; } },

  { id: "modecost", sec: "IG", task: "2-G-4", lesson: "IG2", hero: "Lower total cost", title: "Mode choice with in-transit inventory cost",
    blurb: "Freight plus the carrying cost of goods while they travel.",
    inputs: [["val", "Value of goods shipped ($)", 500000], ["rate", "Carrying rate (%/yr)", 24], ["f1", "Mode 1 freight ($)", 6000], ["d1", "Mode 1 transit days", 30], ["f2", "Mode 2 freight ($)", 28000], ["d2", "Mode 2 transit days", 3]],
    gen: () => ({ val: r(50000, 2000000, 10000), rate: pick([18, 20, 24, 30]), f1: r(1000, 15000, 500), d1: pick([25, 30, 35, 40]), f2: r(8000, 60000, 1000), d2: pick([2, 3, 4, 5]) }),
    calc: v => { const c = d => v.val * v.rate / 100 * d / 365, t1 = v.f1 + c(v.d1), t2 = v.f2 + c(v.d2);
      return { answer: Math.min(t1, t2), ask: "Lower of the two total costs", unit: "$",
        out: [["Lower total cost", t1 <= t2 ? "Mode 1 · " + $(t1, 0) : "Mode 2 · " + $(t2, 0)], ["Mode 1 total", $(t1, 0)], ["Mode 2 total", $(t2, 0)]],
        steps: [`In-transit cost = value × rate × days ÷ 365`, `Mode 1 = ${$(v.f1, 0)} + ${$(c(v.d1), 0)} = ${$(t1, 0)}`, `Mode 2 = ${$(v.f2, 0)} + ${$(c(v.d2), 0)} = ${$(t2, 0)}`, "Also weigh safety stock for longer, less reliable transit and the cost of a stockout."] }; } },

  { id: "perfect", sec: "IG", task: "2-G-7", lesson: "IG3", hero: "Perfect order rate", title: "Perfect order rate",
    blurb: "Multiply the four component rates; the result is lower than any of them.",
    inputs: [["ot", "On time (%)", 96], ["cp", "Complete (%)", 98], ["df", "Damage-free (%)", 99], ["dc", "Correct documents (%)", 97]],
    gen: () => ({ ot: r(85, 99.5, 0.5), cp: r(90, 99.5, 0.5), df: r(95, 99.9, 0.1), dc: r(90, 99.5, 0.5) }),
    calc: v => { const p = v.ot * v.cp * v.df * v.dc / 1e6;
      return { answer: p, ask: "Perfect order rate (%)", unit: "%", out: [["Perfect order rate", n2(p, 1) + "%"]], steps: [`${v.ot}% × ${v.cp}% × ${v.df}% × ${v.dc}% = ${n2(p, 2)}%`] }; } },

  { id: "cpm", sec: "IH", task: "2-H-3", lesson: "IH2", hero: "Project duration", title: "Critical path (three paths)",
    blurb: "Network: A starts; then B, C or E in parallel; D finishes. Paths A-B-D, A-C-D, A-E-D.",
    inputs: [["A", "A duration (days)", 4], ["B", "B duration", 6], ["C", "C duration", 9], ["E", "E duration", 7], ["D", "D duration", 3]],
    gen: () => ({ A: r(2, 10), B: r(3, 15), C: r(3, 15), E: r(3, 15), D: r(2, 8) }),
    calc: v => { const p = { "A-B-D": v.A + v.B + v.D, "A-C-D": v.A + v.C + v.D, "A-E-D": v.A + v.E + v.D }; const mx = Math.max(...Object.values(p)); const crit = Object.keys(p).filter(k => p[k] === mx);
      return { answer: mx, ask: "Minimum project duration (days)", unit: "days",
        out: [["Project duration", mx + " days"], ["Critical path", crit.join(" and ")], ["Float on B / C / E", ["B", "C", "E"].map(x => mx - (v.A + v[x] + v.D)).join(" / ") + " days"]],
        steps: Object.entries(p).map(([k, d]) => `${k} = ${d} days`).concat(["The longest path is critical; activities off it have float equal to the difference."]) }; } },

  { id: "evm", sec: "IH", task: "2-H-3", lesson: "IH2", hero: "Estimate at completion", title: "Earned value: CPI, SPI, EAC",
    blurb: "Compare earned value with plan and actual cost to forecast the finish.",
    inputs: [["bac", "Budget at completion ($)", 200000], ["pv", "Planned value to date ($)", 80000], ["ev", "Earned value to date ($)", 70000], ["ac", "Actual cost to date ($)", 84000]],
    gen: () => { const bac = r(50, 900, 10) * 1000, pv = Math.round(bac * r(20, 80, 5) / 100); return { bac, pv, ev: Math.round(pv * r(70, 115, 1) / 100), ac: Math.round(pv * r(75, 125, 1) / 100) }; },
    calc: v => { const cpi = v.ev / v.ac, spi = v.ev / v.pv, eac = v.bac / cpi;
      return { answer: cpi, ask: "Cost performance index (CPI)", unit: "",
        out: [["Estimate at completion", $(eac, 0)], ["CPI", n2(cpi) + (cpi < 1 ? " (over budget)" : " (on or under budget)")], ["SPI", n2(spi) + (spi < 1 ? " (behind schedule)" : " (on or ahead of schedule)")], ["Cost variance", $(v.ev - v.ac, 0)], ["Schedule variance", $(v.ev - v.pv, 0)]],
        steps: [`CPI = EV ÷ AC = ${n0(v.ev)} ÷ ${n0(v.ac)} = ${n2(cpi, 3)}`, `SPI = EV ÷ PV = ${n0(v.ev)} ÷ ${n0(v.pv)} = ${n2(spi, 3)}`, `EAC = BAC ÷ CPI = ${n0(v.bac)} ÷ ${n2(cpi, 3)} = ${$(eac, 0)}`] }; } }
  );
})();
