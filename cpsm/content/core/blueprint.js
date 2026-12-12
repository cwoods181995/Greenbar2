// CPSM Supply Management Core — blueprint map.
// Section names, task numbers and question counts follow ISM's Certification Candidate
// Handbook (last updated August 2026). Task descriptions are our own short paraphrases,
// not ISM's wording. ISM, CPSM and Certified Professional in Supply Management are
// trademarks of the Institute for Supply Management; this project is not affiliated with ISM.
window.CPSM = window.CPSM || {};
CPSM.version = "v4.0";
CPSM.exams = [
  { id: "core", short: "Core", name: "Supply Management Core", scored: 165, minutes: 180, built: true },
  { id: "integration", short: "Integration", name: "Supply Management Integration", scored: 150, minutes: 165, built: true },
  { id: "leadership", short: "Leadership", name: "Supply Management Leadership", scored: 150, minutes: 165, built: true }
];

CPSM.sections = [
  { id: "A", exam: "core", name: "Sourcing", q: 33, color: "#1f5fa8", tasks: [
    ["1-A-1", 3, "Assess stakeholder needs, make-vs-buy and set sourcing goals"],
    ["1-A-2", 2, "Judge whether internal customer requests are feasible"],
    ["1-A-3", 3, "Analyze potential sources of products and services"],
    ["1-A-4", 3, "Assess sourcing risks and plan mitigations"],
    ["1-A-5", 3, "Pick the buying method from cost, timing, contracts and competition"],
    ["1-A-6", 2, "Run the analyses behind a sourcing strategy"],
    ["1-A-7", 3, "Adopt technology that supports supply management"],
    ["1-A-8", 2, "Increase spend leverage"],
    ["1-A-9", 3, "Execute strategic sourcing plans that match stakeholder goals"],
    ["1-A-10", 3, "Prepare RFIs, bids, quotes and proposals"],
    ["1-A-11", 3, "Compare offers to find best overall value"],
    ["1-A-12", 3, "Use market intelligence in sourcing decisions"]] },
  { id: "B", exam: "core", name: "Category Management", q: 21, color: "#2b8a6e", tasks: [
    ["1-B-1", 6, "Define categories and draft category plans"],
    ["1-B-2", 5, "Create supplier qualification and assessment metrics"],
    ["1-B-3", 5, "Build stakeholder agreement on category plans"],
    ["1-B-4", 5, "Execute the category plan"]] },
  { id: "C", exam: "core", name: "Negotiation", q: 23, color: "#c0392b", tasks: [
    ["1-C-1", 7, "Plan negotiations aligned with organizational objectives"],
    ["1-C-2", 8, "Develop negotiation strategies and tactics"],
    ["1-C-3", 8, "Lead and support supplier negotiations"]] },
  { id: "D", exam: "core", name: "Legal and Contractual", q: 20, color: "#6b4fa0", tasks: [
    ["1-D-1", 4, "Oversee contract drafting within law and policy"],
    ["1-D-2", 4, "Get legal and stakeholder review of contracts"],
    ["1-D-3", 4, "Build and follow legal-compliance processes"],
    ["1-D-4", 4, "Award contracts"],
    ["1-D-5", 4, "Administer contracts and POs through their lifecycle"]] },
  { id: "E", exam: "core", name: "Supplier Relationship Management", q: 25, color: "#b7791f", tasks: [
    ["1-E-1", 3, "Tailor risk-based plans so suppliers meet specifications"],
    ["1-E-2", 3, "Optimize the supply base"],
    ["1-E-3", 3, "Supplier qualification and requirement plans (second task, same theme)"],
    ["1-E-4", 2, "Liaise between suppliers and internal functions"],
    ["1-E-5", 2, "Remove supplier constraints and add value"],
    ["1-E-6", 3, "Run business reviews and evaluate performance against KPIs"],
    ["1-E-7", 2, "Develop supplier capability and innovation"],
    ["1-E-8", 2, "Resolve invoice and payment disputes"],
    ["1-E-9", 3, "Manage supplier risk and compliance"],
    ["1-E-10", 2, "Develop supplier exit strategies"]] },
  { id: "F", exam: "core", name: "Cost and Price Management", q: 23, color: "#0f7c8c", tasks: [
    ["1-F-1", 5, "Analyze spend to set category strategies"],
    ["1-F-2", 4, "Run cost and price analyses, including FX and hedging"],
    ["1-F-3", 4, "Evaluate price indices and build price adjustment formulas"],
    ["1-F-4", 5, "Build cost programs aligned with profit strategy"],
    ["1-F-5", 5, "Track and validate savings and cost avoidance"]] },
  { id: "G", exam: "core", name: "Financial Analysis", q: 20, color: "#8a3b62", tasks: [
    ["1-G-1", 3, "Monitor financial reporting and communicate with stakeholders"],
    ["1-G-2", 3, "Share supplier and market financial indicators"],
    ["1-G-3", 2, "Evaluate supply chain finance and dynamic discounting"],
    ["1-G-4", 2, "Define data models for finance data"],
    ["1-G-5", 3, "Develop purchase, working capital and cash flow strategies"],
    ["1-G-6", 2, "Assess and monitor supplier financial health"],
    ["1-G-7", 2, "Develop supplier cost-improvement strategies"],
    ["1-G-8", 3, "Optimize working capital through terms and inventory"]] }
];

// Question helper: each row is [id, task, difficulty 1-3, stem, options[4], answerIndex, explanation].
// Every question in this project is original; none is copied or reconstructed from an ISM exam.
CPSM.qs = CPSM.qs || [];
CPSM.addQ = rows => rows.forEach(([id, t, d, q, o, a, e]) => CPSM.qs.push({ id, t, d, q, o, a, e }));
