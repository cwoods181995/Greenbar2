// Sections B (Category Management) and C (Negotiation). Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "B1", sec: "B", tasks: ["1-B-1"], mins: 15,
  title: "Defining categories and building the category plan",
  goal: "Explain category management, segment spend with Kraljic, and list what a category plan contains.",
  blocks: [
  ["p", "**Category management** groups related spend (for example \"cable and wire assemblies\") and manages it as a business with its own multi-year strategy, owner and goals. **Strategic sourcing** is a project that ends with a contract. Category management is the ongoing program that decides *which* sourcing projects to run and *when*."],
  ["h", "Defining a category"],
  ["ul", [
    "Group items that share a **supply market** (the same suppliers could make them), not items that share an internal user.",
    "Use a **taxonomy** (a hierarchy such as UNSPSC, or your own) so spend can be classified consistently.",
    "Size it: large enough to matter, small enough that one strategy fits."]],
  ["h", "Kraljic portfolio matrix"],
  ["p", "Peter Kraljic (Harvard Business Review, 1983) placed items on two axes: **profit impact** (spend, effect on product cost or quality) and **supply risk** (scarcity, number of suppliers, switching cost)."],
  ["table", ["Quadrant", "Impact / Risk", "Typical strategy"], [
    ["Strategic", "High / High", "Partnership, long-term agreements, joint development, risk plans"],
    ["Leverage", "High / Low", "Exploit buying power: competitive bidding, e-auctions, consolidation"],
    ["Bottleneck", "Low / High", "Secure supply: buffer stock, alternate specs, find substitutes"],
    ["Non-critical (routine)", "Low / Low", "Simplify: P-cards, catalogs, systems contracts, automation"]]],
  ["trap", "Bottleneck items are low spend but high risk. Never answer \"run a reverse auction\" for a bottleneck item. The goal there is assurance of supply, not price."],
  ["h", "The category plan"],
  ["p", "A category plan is the written strategy for a category, usually covering three to five years."],
  ["ul", [
    "**Category profile:** spend, suppliers, contracts, users, specs, current performance.",
    "**Business requirements:** what stakeholders need (cost, quality, innovation, risk, ESG).",
    "**Market analysis:** supply market structure, cost drivers, trends.",
    "**Strategy and initiatives:** what will change, with a roadmap (waves) and owners.",
    "**Targets and KPIs:** savings, quality, delivery, risk reduction.",
    "**Risks and governance:** who approves, how progress is reported."]],
  ["kestrel", "At Kestrel, standard RF connectors are leverage items: high spend, many suppliers. A custom laser-trimmed pressure sensor is strategic. The plastic cable ties are non-critical: put them on a distributor systems contract and stop spending time on them."],
  ["terms", [
    ["Category management", "Managing a group of related spend as a business unit with a multi-year strategy, owner and targets."],
    ["Kraljic matrix", "A 2×2 portfolio model using profit impact and supply risk: strategic, leverage, bottleneck, non-critical."],
    ["Leverage item", "High profit impact, low supply risk; use competition and buying power."],
    ["Bottleneck item", "Low profit impact, high supply risk; focus on securing supply."],
    ["Strategic item", "High impact and high risk; build partnerships and long-term agreements."],
    ["Category plan", "The documented multi-year strategy for a category, with analysis, initiatives, targets and governance."],
    ["UNSPSC", "United Nations Standard Products and Services Code, a hierarchical taxonomy for classifying spend."]]]
]},

{ id: "B2", sec: "B", tasks: ["1-B-2"], mins: 13,
  title: "Supplier qualification and assessment metrics",
  goal: "Know how suppliers are qualified before award and measured after.",
  blocks: [
  ["h", "Qualifying a supplier"],
  ["p", "Qualification answers one question: *can this supplier reliably meet our requirements?* The depth should match the risk of the category."],
  ["ul", [
    "**Capability and capacity:** equipment, processes, available capacity, engineering skill.",
    "**Quality system:** ISO 9001 certification, and sector standards where relevant (ISO 13485 for medical devices, IATF 16949 for automotive, AS9100 for aerospace). Ask for process capability data (Cpk).",
    "**Financial health:** ratios, credit reports, dependence on a few customers.",
    "**Compliance and ESG:** code of conduct, conflict minerals reporting, labor and environmental practices, export controls.",
    "**Methods:** questionnaires, site audits, reference checks, samples and **first article inspection (FAI)**. For production parts, a formal approval such as **PPAP** (production part approval process) confirms the process can repeatedly make good parts."]],
  ["h", "Metrics: from qualification to scorecard"],
  ["table", ["Dimension", "Example KPI"], [
    ["Quality", "Defective parts per million (PPM), first-pass yield, corrective actions closed on time"],
    ["Delivery", "On-time in-full (OTIF), lead time, lead-time variability"],
    ["Cost", "Price vs. index, cost-reduction ideas delivered, TCO"],
    ["Responsiveness", "Quote turnaround, issue resolution time"],
    ["Innovation and ESG", "New ideas submitted, emissions data shared, audit scores"]]],
  ["p", "Good metrics are **SMART** (specific, measurable, achievable, relevant, time-bound), agreed with the supplier in advance, and few in number. A scorecard with 25 KPIs gets ignored."],
  ["trap", "Certification (ISO 9001) shows a quality *system* exists. It does not prove your part will be good. Qualification for a critical part still needs samples, FAI or a process audit."],
  ["terms", [
    ["Supplier qualification", "Assessing whether a supplier can meet requirements before it is approved to supply."],
    ["First article inspection (FAI)", "Detailed verification of the first production unit against every drawing requirement."],
    ["PPAP", "Production Part Approval Process: an evidence package showing a supplier's process consistently meets requirements."],
    ["ISO 9001", "International standard for quality management systems."],
    ["ISO 13485", "Quality management system standard for medical device organizations."],
    ["PPM (parts per million)", "Defective units per million supplied; a common supplier quality metric."],
    ["OTIF", "On-time in-full: share of orders delivered on the agreed date in the full quantity."],
    ["Cpk", "Process capability index: how well a process stays centered within specification limits."]]]
]},

{ id: "B3", sec: "B", tasks: ["1-B-3", "1-B-4"], mins: 12,
  title: "Stakeholder agreement and executing the category plan",
  goal: "Win cross-functional buy-in and turn the plan into delivered results.",
  blocks: [
  ["h", "Mapping stakeholders"],
  ["p", "A category plan fails without the people who specify, use and pay for the spend. The **power/interest grid** tells you how to engage each group:"],
  ["table", ["Power / Interest", "Approach"], [
    ["High / High", "Manage closely: involve in decisions (for example engineering, plant leaders)"],
    ["High / Low", "Keep satisfied: brief on outcomes (for example the CFO)"],
    ["Low / High", "Keep informed: regular updates (for example end users)"],
    ["Low / Low", "Monitor"]]],
  ["ul", [
    "Use a **cross-functional team** (engineering, quality, operations, finance) to build the plan. People support what they helped create.",
    "Clarify roles with **RACI** (Responsible, Accountable, Consulted, Informed). Only one person is Accountable.",
    "Frame the plan in stakeholders' terms. Engineering cares about performance and risk; finance cares about margin and cash; operations cares about continuity."]],
  ["h", "Executing the plan"],
  ["ol", [
    "Break the strategy into **initiatives** with owners, dates and expected benefits.",
    "Sequence them in **waves** (quick wins first to build credibility, complex changes later).",
    "Set **governance**: a steering group, a review cadence and decision rights.",
    "**Track benefits** with finance-agreed baselines.",
    "**Refresh** the plan yearly or when the market shifts."]],
  ["trap", "When stakeholders resist, the exam's preferred first move is to understand their concerns and involve them, not to escalate to an executive mandate."],
  ["kestrel", "Kestrel's NPI engineers resist your approved-connector list. They fear long qualification delays. You add an engineer to the category team and publish a pre-qualified catalog with lead times. Resistance drops because their problem (speed) is solved."],
  ["terms", [
    ["Power/interest grid", "Stakeholder map placing groups by influence and interest to set engagement strategy."],
    ["RACI", "Responsibility matrix: Responsible, Accountable, Consulted, Informed."],
    ["Cross-functional team", "A team drawn from several functions working on a shared objective."],
    ["Quick win", "An early, low-effort improvement that builds support for larger change."]]]
]},

{ id: "C1", sec: "C", tasks: ["1-C-1"], mins: 15,
  title: "Planning a negotiation",
  goal: "Prepare objectives, alternatives and a fact base before you meet the supplier.",
  blocks: [
  ["p", "Most negotiations are won or lost in preparation. The exam favors answers that put planning, facts and objectives first."],
  ["h", "Negotiate or bid?"],
  ["p", "Competitive bidding works when specs are clear, several qualified suppliers exist, the value justifies the process, and there is time. **Negotiation** fits when the requirement is complex or changing, few suppliers exist, price alone cannot be compared, or a long-term relationship and many terms are at stake."],
  ["h", "The core planning concepts"],
  ["ul", [
    "**BATNA** (best alternative to a negotiated agreement): what you will do if no deal is reached. A strong BATNA is your main source of power. From Fisher and Ury's *Getting to Yes* (1981).",
    "**Reservation point** (walk-away): the worst deal you will accept. It is set by your BATNA.",
    "**Target (most desired outcome)** and **least acceptable agreement:** your aspiration and your floor.",
    "**ZOPA** (zone of possible agreement): the overlap between your reservation point and the supplier's. No overlap means no deal unless something else changes.",
    "**Issues and priorities:** list every term (price, payment, warranty, lead time, volume) and rank them for both sides. Things cheap for you but valuable to them are your trading currency."]],
  ["ex", "Worked example: ZOPA", "Your walk-away: $48 per unit (above this you take your BATNA, a qualified alternate at $48 landed).\nSupplier's walk-away (its cost plus minimum margin): $41.\nZOPA = $41 to $48. Your aim is to settle near $41; the supplier's aim is near $48.\nIf the supplier's floor were $50, there is no ZOPA on price alone. You would need to trade other issues (volume, term, payment) or walk away."],
  ["h", "Building the fact base and team"],
  ["ul", [
    "Price and cost analysis: should-cost, index trends, competing quotes, history.",
    "The supplier's situation: capacity use, financial health, how much they need your business.",
    "**Team roles:** lead negotiator (speaks), technical expert, note-taker and observer. Agree who can concede what before the meeting.",
    "**Agenda and logistics:** order of issues, location, time, attendees.",
    "Rehearse, including the supplier's likely arguments."]],
  ["trap", "Never reveal your reservation point or BATNA weakness. And the BATNA is a real alternative course of action, not a price target."],
  ["terms", [
    ["BATNA", "Best alternative to a negotiated agreement: the course you take if negotiation fails."],
    ["Reservation point", "The least favorable terms a party will accept before walking away."],
    ["ZOPA", "Zone of possible agreement: the range between the parties' reservation points."],
    ["Most desired outcome (MDO)", "The best realistic result a negotiator aims for."],
    ["Least acceptable agreement (LAA)", "The minimum terms a negotiator will accept; similar to the reservation point."]]]
]},

{ id: "C2", sec: "C", tasks: ["1-C-2"], mins: 16,
  title: "Negotiation strategies and tactics",
  goal: "Choose between distributive and integrative approaches and recognize common tactics.",
  blocks: [
  ["h", "Two basic strategies"],
  ["table", ["", "Distributive (win-lose)", "Integrative (win-win)"], [
    ["Assumes", "Fixed pie", "Pie can grow"],
    ["Focus", "Positions (\"I want $40\")", "Interests (\"I need cost certainty\")"],
    ["Information", "Guarded", "Shared"],
    ["Fits", "One-time, commodity, leverage items", "Strategic, long-term relationships"]]],
  ["p", "Most real negotiations mix both: create value first (integrative), then claim it (distributive)."],
  ["h", "Value-creating techniques"],
  ["ul", [
    "**Interests over positions:** ask *why* the supplier wants something.",
    "**Logrolling:** trade issues you value differently (you get price, they get a longer term).",
    "**MESOs:** multiple equivalent simultaneous offers. Present two or three packages of equal value to you and see which the supplier prefers. This reveals their priorities.",
    "**Contingent agreements:** \"if volume exceeds X, price drops to Y\"."]],
  ["h", "Claiming techniques and common tactics"],
  ["table", ["Tactic", "What it looks like", "Counter"], [
    ["Anchoring", "First number shapes the range", "Anchor first with a researched number, or re-anchor firmly"],
    ["Good cop / bad cop", "One side harsh, the other reasonable", "Name it calmly; treat them as one party"],
    ["Limited authority", "\"I'll need my boss's approval\"", "Confirm authority up front"],
    ["Nibble", "Small extra asks after agreement", "Trade every concession; close all issues together"],
    ["Flinch", "Visible shock at an offer", "Stay calm; restate the rationale"],
    ["Deadline pressure", "Artificial time limits", "Test the deadline; plan time buffers"],
    ["Silence", "Letting the pause force a concession", "Be comfortable with silence"]]],
  ["ul", [
    "**Concessions:** make them smaller each time and always get something in return. Big or frequent concessions signal more room.",
    "**Sources of power:** alternatives (BATNA), information, legitimacy (policy, precedent), time, and the relationship itself.",
    "**Culture:** high-context cultures (much of East Asia, the Middle East) rely on relationship and implicit meaning. Low-context cultures (the U.S., Germany) rely on explicit words and contracts. Adjust pace, formality and how directly you say no."]],
  ["trap", "\"Split the difference\" is a weak, positional close. It rarely comes up as the best answer unless the gap is small and the relationship matters more than the money."],
  ["terms", [
    ["Distributive negotiation", "Win-lose bargaining over a fixed amount of value."],
    ["Integrative negotiation", "Win-win bargaining that creates value by addressing both sides' interests."],
    ["Anchoring", "Setting an initial reference point that influences the range of discussion."],
    ["Logrolling", "Trading concessions on issues the parties value differently."],
    ["MESO", "Multiple equivalent simultaneous offers: several packages of equal value to you, offered at once."],
    ["High-context culture", "A culture where meaning relies on relationships, setting and implicit cues."],
    ["Nibble", "A late request for a small extra concession after the main deal is agreed."]]]
]},

{ id: "C3", sec: "C", tasks: ["1-C-3"], mins: 11,
  title: "Conducting and closing the negotiation",
  goal: "Run the meeting, close cleanly, and learn from it.",
  blocks: [
  ["h", "Phases"],
  ["ol", [
    "**Opening:** introductions, agenda, ground rules, a positive tone.",
    "**Exploration:** questions, active listening, testing assumptions, sharing selected information.",
    "**Bargaining:** proposals, packages, trades.",
    "**Closing:** summarize everything agreed, confirm open items, agree next steps.",
    "**Documenting:** a written record or contract amendment, ideally drafted by your side."]],
  ["ul", [
    "**Active listening:** paraphrase, ask open questions, note non-verbal signals.",
    "**Caucus:** take a private break with your team when new information appears. Never debate among yourselves in front of the supplier.",
    "**Ethics:** no misrepresentation of facts, no bluffing about a competitor's quote you do not have, no disclosure of one supplier's confidential data to another. ISM's Principles and Standards of Ethical Supply Management Conduct apply.",
    "**Deadlocks:** change the shape of the deal (add issues), bring in new people, or take time out.",
    "**After the meeting:** debrief the team. What worked, what did we learn about the supplier, what will we prepare differently?",
    "**Virtual negotiations:** set the agenda in writing, keep cameras on, and confirm agreements by written summary right away."]],
  ["trap", "Saying a competitor quoted a lower price when it did not is a misrepresentation. It is unethical and can create legal exposure. On the exam the ethical answer always beats the clever tactic."],
  ["kestrel", "Your harness supplier opens by asking for an 8% copper-driven increase. You have the index data: copper moved 3%, and copper is 35% of the price. That justifies about 1.05%. You ask the supplier to walk through its cost build-up instead of debating 8%. The conversation moves from positions to facts."],
  ["terms", [
    ["Caucus", "A private break during a negotiation for one side to confer."],
    ["Active listening", "Fully attending to, paraphrasing and probing what the other party says."],
    ["Deadlock", "A point where neither party will move; broken by reframing, adding issues or pausing."]]]
]}
);
