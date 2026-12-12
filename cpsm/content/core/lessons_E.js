// Section E — Supplier Relationship Management. Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "E1", sec: "E", tasks: ["1-E-1", "1-E-2", "1-E-3"], mins: 14,
  title: "Segmenting suppliers and optimizing the supply base",
  goal: "Match relationship effort to supplier importance, and right-size the supply base.",
  blocks: [
  ["p", "**SRM** is the discipline of planning and managing interactions with suppliers to maximize the value they deliver. You cannot partner with everyone, so the first step is **segmentation**."],
  ["h", "Supplier segmentation"],
  ["table", ["Segment", "Typical treatment"], [
    ["Strategic / partner", "Executive sponsors, joint roadmaps, shared KPIs, quarterly business reviews, development investment"],
    ["Preferred", "Long-term agreements, scorecards, regular reviews"],
    ["Approved / transactional", "Standard terms, exception-based monitoring"],
    ["Exit / phase-out", "Transition plan, no new business"]]],
  ["p", "Segment on the value and risk of what they supply (Kraljic), their performance, their strategic fit and, increasingly, ESG and resilience factors. Recheck segments at least yearly."],
  ["h", "Risk-based qualification and requirement plans"],
  ["p", "Requirements should scale with risk: a critical single-source sensor supplier gets on-site process audits, PPAP, capacity checks and a business continuity plan review. A packaging supplier gets a questionnaire and certification check. Flowing customer and regulatory requirements (quality, traceability, conflict minerals) down to suppliers is part of the plan."],
  ["h", "Supply base optimization (rationalization)"],
  ["table", ["Benefits of fewer suppliers", "Risks of going too far"], [
    ["More volume per supplier, so better prices", "Dependence and continuity risk"],
    ["Lower admin, onboarding and audit cost", "Less competition and complacency"],
    ["Deeper relationships and collaboration", "Lost access to innovation from new entrants"],
    ["More consistent quality", "Supplier capacity strain"]]],
  ["p", "The goal is the *optimal* number, not the smallest. Start by cutting suppliers with tiny, one-off spend and duplicates in the same category. Keep a qualified second source for critical items."],
  ["trap", "Rationalization is not the same as single sourcing everything. On critical items with high supply risk, the best answer usually keeps an approved alternate."],
  ["terms", [
    ["Supplier relationship management (SRM)", "A structured approach to managing supplier interactions to maximize value and reduce risk."],
    ["Supplier segmentation", "Classifying suppliers by importance and risk to set the level of relationship management."],
    ["Supply base rationalization", "Reducing and optimizing the number of suppliers to the right size."],
    ["Flow-down", "Passing customer or regulatory contract requirements on to suppliers and sub-tier suppliers."]]]
]},

{ id: "E2", sec: "E", tasks: ["1-E-6", "1-E-4", "1-E-5"], mins: 15,
  title: "Performance management, business reviews and the liaison role",
  goal: "Measure suppliers fairly, run good business reviews, drive corrective action and remove constraints.",
  blocks: [
  ["h", "Scorecards, KPIs and SLAs"],
  ["ul", [
    "A **KPI** measures something important (OTIF, PPM, cost trend).",
    "An **SLA** (service level agreement) is a contractual commitment to a service level, often with credits or penalties if it is missed.",
    "A **scorecard** combines a few weighted KPIs into a regular rating shared with the supplier.",
    "Measure what the supplier controls. Hold suppliers to dates they confirmed, not dates you wished for."]],
  ["h", "Business reviews"],
  ["p", "Quarterly business reviews (QBRs) cover performance against KPIs, open corrective actions, forecasts and capacity, cost-reduction ideas, innovation and risk. Good reviews are two-way: ask how *your* company makes the supplier's job harder (late forecasts, spec changes, slow payment)."],
  ["h", "Corrective action"],
  ["p", "For quality or delivery failures, require a structured response such as an **8D** report or CAPA:"],
  ["ol", ["Contain the problem (sort stock, quarantine).", "Find the root cause (5 Whys, fishbone diagram).", "Fix it permanently.", "Verify the fix works.", "Prevent recurrence elsewhere."]],
  ["h", "The liaison role and removing constraints"],
  ["ul", [
    "Supply management is the single point of coordination between suppliers and engineering, quality, planning and finance. It keeps specs, forecasts and data flowing both ways.",
    "**Constraints:** use theory-of-constraints thinking. Find the bottleneck in the supplier's process (capacity, tooling, a sub-tier material) and help remove it.",
    "**Value-added work:** suppliers can take on kitting, sub-assembly, testing or VMI when they can do it cheaper or better.",
    "**Value analysis / value engineering (VA/VE):** study each function of a part to find lower-cost ways to deliver it. Value analysis applies to existing products; value engineering to designs in development."]],
  ["trap", "If a supplier's delivery suddenly drops, the best first step is to investigate the root cause with the supplier, including your own forecast changes. Do not jump to penalties or resourcing."],
  ["kestrel", "Your overmold supplier's OTIF fell to 78%. In the QBR you learn Kestrel's MRP sends 40% of orders inside quoted lead time. You agree to a frozen four-week horizon and a supplier-held safety stock of the top 30 parts. OTIF is back to 96% in two months."],
  ["terms", [
    ["KPI", "Key performance indicator: a metric tracking a critical aspect of performance."],
    ["SLA", "Service level agreement: a contractual commitment to defined service levels and remedies."],
    ["Supplier scorecard", "A periodic report rating a supplier on weighted KPIs."],
    ["Quarterly business review (QBR)", "A structured periodic meeting reviewing performance, plans and improvement with a supplier."],
    ["8D", "Eight-discipline structured problem-solving method for corrective action."],
    ["Root cause analysis", "Finding the underlying cause of a problem, e.g., with 5 Whys or a fishbone diagram."],
    ["Value analysis", "Studying an existing product's functions to deliver them at lower cost."],
    ["Value engineering", "Applying function-cost analysis during design, before production."]]]
]},

{ id: "E3", sec: "E", tasks: ["1-E-7", "1-E-9", "1-E-8", "1-E-10"], mins: 16,
  title: "Supplier development, risk, payment disputes and exit",
  goal: "Improve supplier capability, watch supplier risk, fix invoice problems and leave a supplier cleanly.",
  blocks: [
  ["h", "Supplier development and innovation"],
  ["ul", [
    "**Supplier development:** the buyer invests time, expertise or money to improve a supplier's capability (lean training, quality engineers on site, equipment loans). Do it when the supplier is important and the gap is fixable, and when switching is costlier than improving.",
    "**Early supplier involvement (ESI):** bring suppliers into design early. Most of a product's cost is locked in during design.",
    "**Innovation programs:** idea portals, joint roadmaps, technology days, gain-sharing on supplier ideas.",
    "**Technology:** help suppliers adopt EDI, portals or traceability systems that benefit both sides."]],
  ["h", "Supplier risk and compliance"],
  ["ul", [
    "Monitor financial health, capacity, geographic exposure, cyber security, sub-tier dependencies and regulatory compliance.",
    "Use **risk indicators** (late deliveries rising, payment-term requests, key staff leaving, credit downgrades) as early warnings.",
    "Require **business continuity plans** from critical suppliers, and audit compliance with the supplier code of conduct.",
    "Work with legal, quality, EHS and finance. Supplier risk is cross-functional."]],
  ["h", "Invoice and payment disputes"],
  ["ul", [
    "**Three-way match:** PO, receiving record and invoice must agree before payment. **Two-way match** (PO and invoice) is used for services or low-risk items. **Four-way** adds inspection.",
    "Common causes of mismatches: price not updated in the PO, partial receipts, unit-of-measure errors, duplicate invoices, freight charges not on the PO.",
    "Fix the root cause in the process (master data, PO accuracy), not just the single invoice.",
    "**Evaluated receipt settlement (ERS):** pay from the receipt and PO without an invoice. This removes most disputes for trusted suppliers with clean data."]],
  ["h", "Exit strategies"],
  ["p", "Plan the exit *before* you need it: contract termination rights, transition-assistance obligations, ownership of tooling, drawings and data, and last-time-buy rights."],
  ["ol", ["Qualify the new source before announcing the exit, where possible.", "Build bridge inventory.", "Recover owned tooling and documentation.", "Communicate professionally; keep the supplier motivated to perform through transition.", "Close the contract and settle final payments."]],
  ["trap", "When a supplier is exited, the buyer's biggest risk is a supply gap during transition. The best-answer pattern is \"qualify the alternate and build bridge stock before notifying.\""],
  ["terms", [
    ["Supplier development", "Buyer activities and investment to improve a supplier's performance or capability."],
    ["Early supplier involvement (ESI)", "Involving suppliers in product design and development early."],
    ["Three-way match", "Matching PO, receiving document and invoice before paying."],
    ["Evaluated receipt settlement (ERS)", "Paying suppliers from receipt and PO data without an invoice."],
    ["Business continuity plan", "A documented plan for keeping critical operations running through a disruption."],
    ["Last-time buy", "A final purchase made before a part is discontinued or a supplier is exited."]]]
]}
);
