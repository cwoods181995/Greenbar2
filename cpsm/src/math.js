// Math lab: calculators and randomized drills for the quantitative parts of the Core exam.
// Each tool: inputs (key, label, default), calc(values) -> {out:[[label, value]], steps:[...], answer}, gen() -> random values.
(function () {
  const r = (a, b, s = 1) => Math.round((a + Math.random() * (b - a)) / s) * s;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const $ = (n, d = 2) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const n0 = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  const n2 = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (n, d = 1) => n2(n * 100, d) + "%";
  CPSM.math = [
  { id: "makebuy", hero: "Decision", sec: "A", task: "1-A-1", lesson: "A1", title: "Make or buy: relevant cost",
    blurb: "Only costs that change between the options count. Unavoidable fixed overhead is ignored.",
    inputs: [["mat", "Direct material per unit ($)", 7], ["lab", "Direct labor per unit ($)", 4], ["voh", "Variable overhead per unit ($)", 2], ["afix", "Avoidable fixed cost per unit ($)", 1.5], ["buy", "Supplier price per unit ($)", 14]],
    gen: () => ({ mat: r(3, 12, 0.5), lab: r(2, 8, 0.5), voh: r(1, 4, 0.5), afix: r(0, 3, 0.5), buy: r(8, 24, 0.25) }),
    calc: v => { const make = v.mat + v.lab + v.voh + v.afix; const d = v.buy - make;
      return { answer: make, ask: "Relevant make cost per unit", unit: "$",
        out: [["Relevant make cost", $(make)], ["Buy price", $(v.buy)], ["Decision", d > 0 ? "Make (buying costs " + $(d) + " more per unit)" : d < 0 ? "Buy (saves " + $(-d) + " per unit)" : "Indifferent on cost"]],
        steps: [`Relevant make cost = material + labor + variable OH + avoidable fixed = ${v.mat} + ${v.lab} + ${v.voh} + ${v.afix} = ${$(make)}`, `Compare with buy price ${$(v.buy)}. Unavoidable fixed overhead is excluded because it stays either way.`] }; } },

  { id: "landed", hero: "Landed per unit", sec: "A", task: "1-A-11", lesson: "A4", title: "Landed cost per unit",
    blurb: "Price plus freight, insurance and duty, spread over the units shipped.",
    inputs: [["price", "Unit price ($)", 12.5], ["qty", "Units in shipment", 4000], ["freight", "Freight for shipment ($)", 3200], ["ins", "Insurance (% of goods value)", 0.5], ["duty", "Duty rate (% of goods value)", 3.5]],
    gen: () => ({ price: r(4, 40, 0.25), qty: r(1000, 10000, 500), freight: r(800, 6000, 100), ins: r(0.3, 1.2, 0.1), duty: pick([0, 2.5, 3.5, 5, 7.5]) }),
    calc: v => { const goods = v.price * v.qty, ins = goods * v.ins / 100, duty = goods * v.duty / 100, tot = goods + v.freight + ins + duty, unit = tot / v.qty;
      return { answer: unit, ask: "Landed cost per unit", unit: "$",
        out: [["Goods value", $(goods)], ["Insurance", $(ins)], ["Duty", $(duty)], ["Total landed", $(tot)], ["Landed per unit", $(unit, 3)]],
        steps: [`Goods = ${$(v.price)} × ${n0(v.qty)} = ${$(goods)}`, `Insurance = ${v.ins}% × goods = ${$(ins)}; duty = ${v.duty}% × goods = ${$(duty)}`, `Total = goods + freight ${$(v.freight)} + insurance + duty = ${$(tot)}`, `Per unit = ${$(tot)} ÷ ${n0(v.qty)} = ${$(unit, 3)}. Simplified: duty is often assessed on customs value with country-specific rules.`] }; } },

  { id: "weighted", hero: "Best value", sec: "A", task: "1-A-11", lesson: "A4", title: "Weighted supplier scoring",
    blurb: "Weights are set before bids are opened. Score × weight, then add.",
    inputs: [["w1", "Weight: price (%)", 40], ["w2", "Weight: quality (%)", 35], ["w3", "Weight: delivery (%)", 25], ["a1", "Supplier A price score (0-10)", 9], ["a2", "Supplier A quality score", 6], ["a3", "Supplier A delivery score", 7], ["b1", "Supplier B price score", 7], ["b2", "Supplier B quality score", 9], ["b3", "Supplier B delivery score", 8]],
    gen: () => { const w1 = pick([30, 40, 50]), w2 = pick([20, 30, 35]); return { w1, w2, w3: 100 - w1 - w2, a1: r(4, 10), a2: r(4, 10), a3: r(4, 10), b1: r(4, 10), b2: r(4, 10), b3: r(4, 10) }; },
    calc: v => { const W = v.w1 + v.w2 + v.w3; const A = (v.w1 * v.a1 + v.w2 * v.a2 + v.w3 * v.a3) / W, B = (v.w1 * v.b1 + v.w2 * v.b2 + v.w3 * v.b3) / W;
      return { answer: B, ask: "Supplier B weighted score", unit: "",
        out: [["Supplier A", n2(A)], ["Supplier B", n2(B)], ["Best value", A > B ? "Supplier A" : B > A ? "Supplier B" : "Tie"]].concat(W !== 100 ? [["Note", "Weights sum to " + W + "%, normalized"]] : []),
        steps: [`A = ${v.w1}%×${v.a1} + ${v.w2}%×${v.a2} + ${v.w3}%×${v.a3} = ${n2(A)}`, `B = ${v.w1}%×${v.b1} + ${v.w2}%×${v.b2} + ${v.w3}%×${v.b3} = ${n2(B)}`] }; } },

  { id: "breakeven", hero: "Break-even volume", sec: "F", task: "1-F-2", lesson: "F2", title: "Break-even volume",
    blurb: "Fixed cost ÷ contribution margin. Above break-even, every unit adds profit.",
    inputs: [["fixed", "Supplier fixed costs per year ($)", 120000], ["var", "Variable cost per unit ($)", 30], ["price", "Price per unit ($)", 45]],
    gen: () => { const vc = r(10, 60, 1); return { fixed: r(50000, 400000, 10000), var: vc, price: vc + r(5, 30, 1) }; },
    calc: v => { const cm = v.price - v.var, be = cm > 0 ? v.fixed / cm : NaN;
      return { answer: be, ask: "Break-even volume (units)", unit: "units",
        out: [["Contribution margin", $(cm)], ["Break-even volume", isNaN(be) ? "None: price ≤ variable cost" : n0(Math.ceil(be)) + " units"]],
        steps: [`Contribution margin = price − variable cost = ${$(v.price)} − ${$(v.var)} = ${$(cm)}`, `Break-even = fixed ÷ margin = ${$(v.fixed, 0)} ÷ ${$(cm)} = ${n2(be, 1)} units`] }; } },

  { id: "learning", hero: "Cumulative average per unit", sec: "F", task: "1-F-2", lesson: "F2", title: "Learning curve (cumulative average)",
    blurb: "Each doubling of cumulative output cuts the average time per unit to the curve rate.",
    inputs: [["first", "Hours for the first unit", 100], ["rate", "Learning rate (%)", 80], ["n", "Cumulative units", 8]],
    gen: () => ({ first: r(40, 300, 10), rate: pick([75, 80, 85, 90]), n: pick([2, 4, 8, 16, 32]) }),
    calc: v => { const b = Math.log(v.rate / 100) / Math.log(2), avg = v.first * Math.pow(v.n, b), tot = avg * v.n;
      return { answer: avg, ask: "Cumulative average hours per unit", unit: "h",
        out: [["Exponent b", n2(b, 4)], ["Cumulative average per unit", n2(avg) + " h"], ["Total hours for all units", n2(tot, 1) + " h"]],
        steps: [`b = log(${v.rate / 100}) ÷ log(2) = ${n2(b, 4)}`, `Average at N = first × N^b = ${v.first} × ${v.n}^${n2(b, 4)} = ${n2(avg)} h`, `Total = average × N = ${n2(tot, 1)} h`, Number.isInteger(Math.log2(v.n)) ? `Check by doubling: ${v.first} × ${v.rate / 100}^${Math.log2(v.n)} = ${n2(v.first * Math.pow(v.rate / 100, Math.log2(v.n)))} h` : "N is not a power of 2, so use the formula."] }; } },

  { id: "fxband", hero: "Effective rate", sec: "F", task: "1-F-2", lesson: "F2", title: "Currency band sharing",
    blurb: "Moves inside the band are absorbed; moves beyond it are shared by an agreed split.",
    inputs: [["amt", "Invoice amount in foreign currency", 500000], ["base", "Base rate (USD per unit of foreign currency)", 1.1], ["band", "Band (± %)", 5], ["share", "Buyer share of excess (%)", 50], ["now", "Current rate", 1.21]],
    gen: () => { const base = pick([1.05, 1.1, 1.15, 1.25, 0.75]); return { amt: r(100000, 900000, 50000), base, band: pick([3, 5]), share: 50, now: +(base * (1 + pick([-1, 1]) * r(2, 14, 1) / 100)).toFixed(4) }; },
    calc: v => { const up = v.base * (1 + v.band / 100), lo = v.base * (1 - v.band / 100); let eff = v.base, note;
      if (v.now > up) { eff = up + (v.now - up) * v.share / 100; note = "Above the band: the excess over " + n2(up, 4) + " is shared"; }
      else if (v.now < lo) { eff = lo - (lo - v.now) * v.share / 100; note = "Below the band: the excess under " + n2(lo, 4) + " is shared"; }
      else note = "Inside the band: invoice at the base rate";
      const usd = v.amt * eff;
      return { answer: eff, ask: "Effective exchange rate the buyer pays", unit: "",
        out: [["Band", n2(lo, 4) + " to " + n2(up, 4)], ["Effective rate", n2(eff, 4)], ["Buyer cost (USD)", $(usd, 0)], ["At base rate", $(v.amt * v.base, 0)]],
        steps: [note, `Effective rate = ${n2(eff, 4)}; USD cost = ${n0(v.amt)} × ${n2(eff, 4)} = ${$(usd, 0)}`, "Contract designs vary: some share the whole move once the band is breached. Read the clause."] }; } },

  { id: "ppa", hero: "Adjusted price", sec: "F", task: "1-F-3", lesson: "F3", title: "Index price adjustment",
    blurb: "Only the indexed share of cost moves. A deadband blocks small changes.",
    inputs: [["base", "Base price ($)", 50], ["share", "Indexed share of cost (%)", 40], ["i0", "Index at base period", 8000], ["i1", "Index now", 9200], ["dead", "Deadband (± % index move)", 3]],
    gen: () => { const i0 = pick([100, 150, 200, 250, 8000, 9500]); return { base: r(5, 120, 0.5), share: pick([20, 25, 30, 35, 40, 50]), i0, i1: +(i0 * (1 + r(-15, 20, 1) / 100)).toFixed(1), dead: pick([0, 3, 5]) }; },
    calc: v => { const ch = v.i1 / v.i0 - 1; const applies = Math.abs(ch) * 100 > v.dead; const f = applies ? v.share / 100 * (v.i1 / v.i0) + (1 - v.share / 100) : 1; const p = v.base * f;
      return { answer: p, ask: "Adjusted price", unit: "$",
        out: [["Index change", pct(ch)], ["Adjustment applies", applies ? "Yes" : "No (inside deadband)"], ["Adjusted price", $(p)], ["Price change", pct(f - 1, 2)]],
        steps: [`Index change = ${v.i1} ÷ ${v.i0} − 1 = ${pct(ch)}`, applies ? `Exceeds ±${v.dead}% deadband, so adjust.` : `Within ±${v.dead}% deadband: no change.`, applies ? `New price = ${$(v.base)} × [${v.share / 100} × ${n2(v.i1 / v.i0, 4)} + ${n2(1 - v.share / 100)}] = ${$(v.base)} × ${n2(f, 4)} = ${$(p)}` : `Price stays ${$(v.base)}`] }; } },

  { id: "tco", hero: "Lower TCO", sec: "F", task: "1-F-4", lesson: "F4", title: "Total cost of ownership (two options)",
    blurb: "Undiscounted lifecycle cost and the year the pricier option catches up.",
    inputs: [["pa", "Option A price ($)", 200000], ["ca", "Option A annual cost ($)", 30000], ["ra", "Option A resale ($)", 20000], ["pb", "Option B price ($)", 240000], ["cb", "Option B annual cost ($)", 18000], ["rb", "Option B resale ($)", 40000], ["yrs", "Years of use", 5]],
    gen: () => { const pa = r(50000, 300000, 10000); return { pa, ca: r(10000, 50000, 1000), ra: r(0, 40000, 5000), pb: pa + r(10000, 80000, 5000), cb: r(5000, 40000, 1000), rb: r(0, 60000, 5000), yrs: pick([3, 4, 5, 6, 7]) }; },
    calc: v => { const A = v.pa + v.ca * v.yrs - v.ra, B = v.pb + v.cb * v.yrs - v.rb; const dy = v.ca - v.cb, cross = dy > 0 ? (v.pb - v.pa) / dy : NaN;
      return { answer: B, ask: "Option B total cost of ownership", unit: "$",
        out: [["TCO A", $(A, 0)], ["TCO B", $(B, 0)], ["Lower TCO", A < B ? "Option A" : B < A ? "Option B" : "Tie"], ["Operating-cost payback of B's extra price", isNaN(cross) ? "Never (B does not save annually)" : n2(cross, 1) + " years"]],
        steps: [`TCO A = ${$(v.pa, 0)} + ${v.yrs}×${$(v.ca, 0)} − ${$(v.ra, 0)} = ${$(A, 0)}`, `TCO B = ${$(v.pb, 0)} + ${v.yrs}×${$(v.cb, 0)} − ${$(v.rb, 0)} = ${$(B, 0)}`, "A full analysis discounts future cash flows (see NPV)."] }; } },

  { id: "savings", hero: "Hard savings", sec: "F", task: "1-F-5", lesson: "F4", title: "Savings vs. cost avoidance",
    blurb: "Hard savings are measured from the baseline; preventing an increase is avoidance.",
    inputs: [["old", "Baseline (current) price ($)", 12.4], ["req", "Supplier's requested price ($)", 13.1], ["neg", "Negotiated price ($)", 11.9], ["vol", "Annual volume", 50000]],
    gen: () => { const old = r(2, 60, 0.05); return { old: +old.toFixed(2), req: +(old * (1 + r(2, 12, 1) / 100)).toFixed(2), neg: +(old * (1 + r(-8, 6, 1) / 100)).toFixed(2), vol: r(5000, 200000, 5000) }; },
    calc: v => { const hard = Math.max(0, v.old - v.neg) * v.vol, avoid = Math.max(0, v.req - Math.max(v.neg, v.old)) * v.vol, inc = Math.max(0, v.neg - v.old) * v.vol;
      return { answer: hard, ask: "Annual hard savings", unit: "$",
        out: [["Hard savings", $(hard, 0)], ["Cost avoidance", $(avoid, 0)]].concat(inc ? [["Net cost increase vs. baseline", $(inc, 0)]] : []),
        steps: [`Hard savings = max(0, baseline − negotiated) × volume = max(0, ${v.old} − ${v.neg}) × ${n0(v.vol)} = ${$(hard, 0)}`, `Avoidance = (requested − max(negotiated, baseline)) × volume = ${$(avoid, 0)}`, "Report the two separately. Avoidance does not reduce the budget."] }; } },

  { id: "incentive", hero: "Adjusted fee", sec: "D", task: "1-D-4", lesson: "D3", title: "Incentive fee (CPIF / FPI share)",
    blurb: "Under- or over-runs versus target cost are shared by the ratio, adjusting the fee.",
    inputs: [["tc", "Target cost ($)", 100000], ["tf", "Target fee ($)", 10000], ["bs", "Buyer share (%)", 80], ["ac", "Actual cost ($)", 90000]],
    gen: () => { const tc = r(50000, 500000, 10000); return { tc, tf: Math.round(tc * pick([0.06, 0.08, 0.1]) / 100) * 100, bs: pick([70, 75, 80, 85]), ac: Math.round(tc * (1 + r(-15, 15, 1) / 100) / 100) * 100 }; },
    calc: v => { const diff = v.tc - v.ac, fee = v.tf + diff * (100 - v.bs) / 100, pay = v.ac + fee;
      return { answer: fee, ask: "Supplier's adjusted fee", unit: "$",
        out: [["Under(+)/over(−) run", $(diff, 0)], ["Adjusted fee", $(fee, 0)], ["Total paid", $(pay, 0)]],
        steps: [`Variance = target − actual = ${$(v.tc, 0)} − ${$(v.ac, 0)} = ${$(diff, 0)}`, `Supplier share = ${100 - v.bs}% × ${$(diff, 0)} = ${$(diff * (100 - v.bs) / 100, 0)}`, `Fee = ${$(v.tf, 0)} + supplier share = ${$(fee, 0)} (ignores min/max fee limits or a price ceiling)`] }; } },

  { id: "ratios", hero: "Quick ratio", sec: "G", task: "1-G-6", lesson: "G1", title: "Supplier health ratios",
    blurb: "Liquidity and leverage from a supplier's balance sheet.",
    inputs: [["ca", "Current assets ($M)", 4], ["inv", "of which inventory ($M)", 2.2], ["cl", "Current liabilities ($M)", 3.2], ["tl", "Total liabilities ($M)", 9], ["eq", "Shareholders' equity ($M)", 3]],
    gen: () => { const ca = r(2, 20, 0.1); return { ca: +ca.toFixed(1), inv: +(ca * r(20, 70, 1) / 100).toFixed(1), cl: r(1, 18, 0.1), tl: r(3, 40, 0.5), eq: r(1, 20, 0.5) }; },
    calc: v => { const cur = v.ca / v.cl, q = (v.ca - v.inv) / v.cl, de = v.tl / v.eq;
      const flag = [cur < 1 ? "current ratio below 1" : null, q < 0.8 ? "weak quick ratio" : null, de > 2 ? "high leverage" : null].filter(Boolean);
      return { answer: q, ask: "Quick ratio", unit: "",
        out: [["Current ratio", n2(cur)], ["Quick ratio", n2(q)], ["Debt-to-equity", n2(de)], ["Read", flag.length ? "Watch: " + flag.join(", ") : "No obvious liquidity or leverage flag"]],
        steps: [`Current = ${v.ca} ÷ ${v.cl} = ${n2(cur)}`, `Quick = (${v.ca} − ${v.inv}) ÷ ${v.cl} = ${n2(q)}`, `D/E = ${v.tl} ÷ ${v.eq} = ${n2(de)}`, "Thresholds are rules of thumb. Compare with industry norms and trends."] }; } },

  { id: "discount", hero: "Annualized return of paying early", sec: "G", task: "1-G-8", lesson: "G2", title: "Early-payment discount: annualized rate",
    blurb: "Is paying early worth it? Compare with the cost of capital.",
    inputs: [["d", "Discount (%)", 2], ["dd", "Discount days", 10], ["net", "Net days", 30], ["coc", "Cost of capital (%)", 9]],
    gen: () => ({ d: pick([0.5, 1, 1.5, 2, 3]), dd: pick([10, 15]), net: pick([30, 45, 60]), coc: pick([6, 8, 9, 10, 12]) }),
    calc: v => { const a = v.d / (100 - v.d) * 365 / (v.net - v.dd);
      return { answer: a * 100, ask: "Annualized rate (%)", unit: "%",
        out: [["Annualized return of paying early", pct(a)], ["Cost of capital", v.coc + "%"], ["Decision", a * 100 > v.coc ? "Take the discount" : "Pay at net terms"]],
        steps: [`Rate = d ÷ (100 − d) × 365 ÷ (net − discount days) = ${v.d}/${100 - v.d} × 365/${v.net - v.dd} = ${pct(a)}`, `Compare with ${v.coc}% cost of capital.`] }; } },

  { id: "ccc", hero: "Current CCC", sec: "G", task: "1-G-8", lesson: "G2", title: "Cash conversion cycle",
    blurb: "DIO + DSO − DPO, and what a terms change does to it.",
    inputs: [["dio", "Days inventory outstanding", 75], ["dso", "Days sales outstanding", 50], ["dpo", "Days payables outstanding", 45], ["ndpo", "New DPO after terms change", 60]],
    gen: () => { const dpo = r(25, 60, 5); return { dio: r(30, 120, 5), dso: r(25, 75, 5), dpo, ndpo: dpo + r(5, 30, 5) }; },
    calc: v => { const c = v.dio + v.dso - v.dpo, c2 = v.dio + v.dso - v.ndpo;
      return { answer: c, ask: "Current cash conversion cycle (days)", unit: "days",
        out: [["Current CCC", c + " days"], ["CCC with new DPO", c2 + " days"], ["Improvement", (c - c2) + " days"]],
        steps: [`CCC = ${v.dio} + ${v.dso} − ${v.dpo} = ${c}`, `New CCC = ${v.dio} + ${v.dso} − ${v.ndpo} = ${c2}`] }; } },

  { id: "npv", hero: "NPV", sec: "G", task: "1-G-5", lesson: "G3", title: "NPV and payback",
    blurb: "Discount equal annual savings and compare with the investment.",
    inputs: [["inv", "Investment ($)", 50000], ["cf", "Annual saving ($)", 18000], ["yrs", "Years", 4], ["rate", "Discount rate (%)", 10]],
    gen: () => ({ inv: r(20000, 300000, 5000), cf: r(5000, 90000, 1000), yrs: pick([3, 4, 5, 6]), rate: pick([6, 8, 10, 12]) }),
    calc: v => { const i = v.rate / 100, af = (1 - Math.pow(1 + i, -v.yrs)) / i, pv = v.cf * af, npv = pv - v.inv, pb = v.inv / v.cf;
      return { answer: npv, ask: "NPV", unit: "$",
        out: [["Annuity factor", n2(af, 3)], ["PV of savings", $(pv, 0)], ["NPV", $(npv, 0)], ["Simple payback", n2(pb, 1) + " years"], ["Decision", npv > 0 ? "Accept (NPV > 0)" : "Reject (NPV ≤ 0)"]],
        steps: [`Annuity factor = [1 − (1 + ${i})^−${v.yrs}] ÷ ${i} = ${n2(af, 4)}`, `PV = ${$(v.cf, 0)} × ${n2(af, 4)} = ${$(pv, 0)}`, `NPV = PV − investment = ${$(npv, 0)}`, `Payback = ${$(v.inv, 0)} ÷ ${$(v.cf, 0)} = ${n2(pb, 2)} yrs (ignores time value)`] }; } }
  ];
})();
