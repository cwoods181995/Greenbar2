// Leadership sections LA (Strategy), LB (Stakeholders), LC (Talent). Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "LA1", sec: "LA", tasks: ["3-A-1"], mins: 17,
  title: "Strategic planning: from vision to execution",
  goal: "Know the tools leaders use to set strategy and turn it into supply management goals that get done.",
  blocks: [
  ["p", "The Leadership exam assumes you run a supply organization. The questions ask what a CPO or director should do, so the best answer usually connects supply decisions to enterprise strategy, people and risk."],
  ["h", "The planning sequence"],
  ["ol", ["**Mission** (why we exist) and **vision** (where we're going).", "**Environmental scan:** external (PESTLE, Five Forces) and internal (capabilities, SWOT).", "**Strategic choices:** where to compete and how to win.", "**Objectives and initiatives:** measurable goals with owners and funding.", "**Deployment:** cascade goals to functions and people.", "**Execution and review:** track, learn, adjust."]],
  ["h", "Frameworks that show up"],
  ["table", ["Framework", "Use"], [
    ["Porter's generic strategies", "Cost leadership, differentiation or focus. Supply strategy must support the chosen one"],
    ["Ansoff matrix", "Growth options: market penetration, market development, product development, diversification"],
    ["Balanced scorecard (Kaplan and Norton)", "Goals and measures in four perspectives: financial, customer, internal process, learning and growth"],
    ["OKRs", "Objectives with a few measurable key results, reviewed often"],
    ["Hoshin kanri (policy deployment)", "Cascading a few breakthrough objectives through the organization with catchball feedback"]]],
  ["h", "Supply management's strategic contribution"],
  ["ul", [
    "Translate corporate goals into a **supply strategy**: cost, risk, innovation, ESG, working capital and talent priorities.",
    "Bring **external intelligence** in: supply market shifts can change corporate strategy (a scarce material, a new technology).",
    "Plan **execution capacity**: strategies fail more often in execution than in design. Resource the few priorities that matter and stop lower-value work."]],
  ["trap", "A supply strategy built only on cost savings is misaligned for a company that competes on innovation or speed. The exam rewards answers that tie supply goals to the enterprise strategy."],
  ["terms", [
    ["Mission statement", "A statement of an organization's purpose and what it does."],
    ["Vision statement", "A statement of the future state an organization aims to reach."],
    ["Porter's generic strategies", "Three ways to compete: cost leadership, differentiation and focus."],
    ["Ansoff matrix", "A growth-strategy grid: market penetration, market development, product development, diversification."],
    ["Balanced scorecard", "A performance framework using financial, customer, internal process, and learning and growth perspectives."],
    ["OKRs", "Objectives and key results: a goal-setting method pairing qualitative objectives with measurable results."],
    ["Hoshin kanri", "Policy deployment: cascading breakthrough objectives through an organization with two-way feedback."]]]
]},

{ id: "LA2", sec: "LA", tasks: ["3-A-2", "3-A-4"], mins: 14,
  title: "Stakeholder alignment, business plans and procedures",
  goal: "Keep executives and functions aligned with supply goals, and maintain the plans and procedures that govern the work.",
  blocks: [
  ["h", "Building alignment at the top"],
  ["ul", [
    "Map senior stakeholders by influence and interest; know each one's goals (CFO: margin and cash; COO: continuity; CTO: innovation; GC: risk).",
    "Hold regular reviews with business-unit leaders and use joint goals and shared KPIs, so supply's success is their success.",
    "Escalate trade-offs early through governance (steering committees, S&OP, executive reviews), with options rather than problems."]],
  ["h", "The supply management business plan"],
  ["p", "An annual (often multi-year) plan for the function: objectives linked to corporate strategy, category priorities, savings and value targets, risk and ESG goals, technology projects, organization and talent needs, budget and KPIs."],
  ["h", "Policies vs. procedures"],
  ["table", ["", "Policy", "Procedure"], [
    ["Answers", "What and why: the rule and its intent", "How: the step-by-step method"],
    ["Approved by", "Senior leadership or board", "Function leadership"],
    ["Changes", "Rarely", "As processes and systems change"],
    ["Example", "All purchases over $25,000 need competitive bids unless an exception is approved", "How to run a three-bid RFQ in the e-sourcing tool"]]],
  ["ul", ["Keep a controlled policy and procedure manual: owners, version control, review dates and training.", "Support procedures with templates, system controls and help, so compliance is the easy path.", "Retire outdated documents; conflicting versions cause noncompliance."]],
  ["trap", "A policy states the rule and authority; a procedure explains how to carry it out. Exam options often mix them up."],
  ["terms", [
    ["Policy", "A high-level rule stating what must be done and why, approved by senior management."],
    ["Procedure", "Step-by-step instructions for carrying out a policy or process."],
    ["Supply management business plan", "The function's plan linking its objectives, initiatives, resources and budget to corporate strategy."],
    ["Steering committee", "A senior cross-functional group that sets direction and resolves escalated issues."],
    ["Document control", "Managing versions, approvals, distribution and retirement of controlled documents."]]]
]},

{ id: "LA3", sec: "LA", tasks: ["3-A-3"], mins: 13,
  title: "Managing budget performance",
  goal: "Run the supply function's budget and help the organization hit its cost plan.",
  blocks: [
  ["h", "Two budgets supply management touches"],
  ["ul", [
    "**The function's own operating budget:** headcount, systems, travel, consultants. Manage it like any cost center.",
    "**The company's material and services cost plan:** supply management forecasts prices, inflation and savings that finance builds into COGS and expense budgets."]],
  ["h", "Variance analysis"],
  ["p", "Split variances so the right people act on them:"],
  ["ul", ["**Price (rate) variance:** (actual price − budgeted price) × actual quantity. Usually supply management's.", "**Volume (usage) variance:** (actual quantity − budgeted quantity) × budgeted price. Usually driven by demand or operations.", "**Mix variance:** a change in the proportion of items bought."]],
  ["ex", "Worked example: price vs. volume", "Budget: 10,000 units at $20 = $200,000. Actual: 11,000 units at $21 = $231,000. Total variance $31,000 unfavorable.\nPrice variance = (21 − 20) × 11,000 = $11,000 unfavorable (supply's to explain).\nVolume variance = (11,000 − 10,000) × 20 = $20,000 unfavorable (higher demand).\nCheck: 11,000 + 20,000 = 31,000."],
  ["ul", ["Forecast inflation and index movements honestly in the budget; don't hide risk to look good.", "Report savings in finance terms so they can be built into budgets (see Core lesson F4).", "Use flexible budgets when volume swings, so price performance isn't masked by volume."]],
  ["trap", "An unfavorable total material variance doesn't mean supply management failed: split price from volume before judging."],
  ["terms", [
    ["Price variance", "The difference between actual and budgeted price multiplied by actual quantity."],
    ["Volume variance", "The difference between actual and budgeted quantity multiplied by budgeted price."],
    ["Cost center", "A unit whose manager is accountable for costs, not revenue."],
    ["Flexible budget", "A budget adjusted to actual activity levels for fair comparison."]]]
]},

{ id: "LA4", sec: "LA", tasks: ["3-A-5"], mins: 16,
  title: "Mergers, acquisitions and divestitures",
  goal: "Know the supply chain issues to raise before, during and after a deal.",
  blocks: [
  ["h", "Before the deal: due diligence"],
  ["ul", [
    "**Contracts:** change-of-control and assignment clauses, exclusivity, minimum purchase commitments, termination penalties.",
    "**Supplier concentration and risk:** single sources, distressed suppliers, sanctioned or high-risk regions.",
    "**Liabilities:** open claims, warranty exposure, compliance gaps (conflict minerals, forced labor, export controls).",
    "**Synergy estimate:** overlapping spend that can be combined for leverage."]],
  ["h", "Antitrust guardrails"],
  ["ul", [
    "In the U.S., larger deals require **Hart-Scott-Rodino** premerger notification and a waiting period.",
    "Until closing, the companies remain competitors. Sharing competitively sensitive data (prices, supplier terms) or acting as one company ('**gun-jumping**') is illegal.",
    "Use a **clean team** (a small, walled-off group, often outside advisors) to analyze sensitive data for integration planning."]],
  ["h", "After closing: integration"],
  ["ol", ["**Day 1 readiness:** keep supply flowing; nothing should break on Day 1.", "Harmonize policies, terms and systems.", "Consolidate overlapping suppliers and contracts to capture synergies.", "Communicate with suppliers early, and protect key relationships and talent."]],
  ["h", "Divestitures"],
  ["ul", ["Separate contracts (assign, split or replicate them), data and systems.", "**Transition services agreements (TSAs):** the seller keeps providing services (purchasing, IT, logistics) for a set period while the buyer stands up its own.", "Watch stranded costs left with the remaining business."]],
  ["trap", "Before closing, the parties may plan integration but must not coordinate commercial behavior or swap competitively sensitive information outside a clean team."],
  ["terms", [
    ["Due diligence", "Investigation of a target company's contracts, liabilities, operations and risks before a deal."],
    ["Change-of-control clause", "A contract term giving rights (such as termination) when ownership of a party changes."],
    ["Gun-jumping", "Illegally combining operations or coordinating as one company before regulatory clearance and closing."],
    ["Clean team", "A restricted group permitted to review competitively sensitive data for deal planning."],
    ["Transition services agreement (TSA)", "A contract in which the seller provides services to a divested business for a transition period."],
    ["Synergy", "Value from combining businesses, such as lower costs from consolidated spend."],
    ["Hart-Scott-Rodino Act", "U.S. law requiring premerger notification and a waiting period for larger transactions."]]]
]},

{ id: "LB1", sec: "LB", tasks: ["3-B-1", "3-B-3"], mins: 15,
  title: "Supplier relationships and showing supply management's value",
  goal: "Choose the right relationship model and prove the full value supply management creates.",
  blocks: [
  ["h", "The relationship spectrum"],
  ["table", ["Type", "Features", "Fits"], [
    ["Transactional (arm's length)", "Price-driven, short term, little sharing", "Commodities, routine items"],
    ["Collaborative / preferred", "Longer term, shared information and KPIs", "Important items, several capable suppliers"],
    ["Strategic alliance or partnership", "Joint goals, shared investment and risk, executive ties", "Critical, differentiating inputs"],
    ["Joint venture / equity", "Shared ownership of a new entity", "Large, long-term strategic bets"]]],
  ["p", "Evaluate relationships periodically: does each one still deliver results that justify the investment? Being a **customer of choice** (one the supplier prioritizes for capacity, innovation and service) is a competitive advantage in tight markets."],
  ["h", "Value beyond savings"],
  ["ul", [
    "**Cost:** savings, cost avoidance, TCO.",
    "**Revenue and growth:** faster launches, supplier innovation, new capabilities.",
    "**Risk:** continuity, resilience, compliance.",
    "**Working capital:** terms, inventory, supply chain finance.",
    "**ESG:** emissions, diversity, human rights.",
    "**Quality and service.**"]],
  ["ex", "Worked example: procurement ROI", "Validated annual savings $6.0M; supply management department cost $1.5M.\nProcurement ROI = 6.0 ÷ 1.5 = 4:1 (or 400%).\nUseful as one headline, but pair it with risk, working capital and innovation results so value isn't reduced to price alone."],
  ["trap", "When leadership asks how supply management adds value, the strongest answers are measured, finance-validated and broader than price."],
  ["terms", [
    ["Strategic alliance", "A long-term collaboration in which organizations share goals, resources and risks."],
    ["Customer of choice", "A buyer that suppliers prioritize because it is attractive to serve."],
    ["Procurement ROI", "Value delivered by supply management divided by the cost of the function."],
    ["Joint venture", "A separate entity jointly owned by two or more organizations."]]]
]},

{ id: "LB2", sec: "LB", tasks: ["3-B-2", "3-B-5"], mins: 16,
  title: "Leading cross-functional teams and representing supply management",
  goal: "Form and lead teams that deliver, handle conflict, and represent the function outside the company.",
  blocks: [
  ["h", "Forming the team"],
  ["ul", ["Write a **team charter:** purpose, scope, deliverables, decision rights, members and time commitments, sponsor.", "Pick members for skills and influence in their function, and get their managers' commitment of time.", "Set ground rules and a cadence."]],
  ["h", "How teams develop (Tuckman)"],
  ["p", "**Forming** (polite, unclear) → **storming** (conflict over roles and direction) → **norming** (agreed ways of working) → **performing** (high output) → **adjourning** (closing). Storming is normal; the leader's job is to move the team through it."],
  ["h", "Handling conflict (Thomas-Kilmann modes)"],
  ["table", ["Mode", "When it fits"], [
    ["Collaborating", "Important issue, time to find a win-win"],
    ["Compromising", "Moderate stakes, need a quick middle ground"],
    ["Competing", "Urgent, unpopular decisions, or ethics and safety"],
    ["Accommodating", "The issue matters more to the other side; building goodwill"],
    ["Avoiding", "Trivial issue, or emotions need time to cool"]]],
  ["h", "Leading without formal authority"],
  ["p", "Cross-functional members report elsewhere. Influence through a shared goal, data, reciprocity, recognition and visible executive sponsorship. Adapt leadership style to the team's readiness (directing early, delegating to experienced members)."],
  ["h", "Representing supply management externally"],
  ["ul", ["Industry associations (such as ISM affiliates), conferences, supplier councils, universities and government consultations.", "Speak only within approved messages; protect confidential information and follow antitrust rules in industry meetings (no discussing prices or allocating markets with competitors).", "Represent the profession ethically; external visibility also helps recruiting and supplier attraction."]],
  ["trap", "At an industry association meeting, discussing pricing or supplier terms with competitors' buyers raises antitrust risk, however casual it seems."],
  ["terms", [
    ["Team charter", "A document defining a team's purpose, scope, roles, decision rights and deliverables."],
    ["Tuckman's stages", "Forming, storming, norming, performing and adjourning."],
    ["Thomas-Kilmann conflict modes", "Competing, collaborating, compromising, avoiding and accommodating."],
    ["Situational leadership", "Adapting leadership style to followers' competence and commitment."],
    ["Influence without authority", "Leading people who don't report to you through shared goals, credibility and reciprocity."]]]
]},

{ id: "LB3", sec: "LB", tasks: ["3-B-4", "3-B-6"], mins: 13,
  title: "Keeping plans current and adapting to changing markets",
  goal: "Revise plans and procedures in a controlled way, and lead change as markets and technology shift.",
  blocks: [
  ["h", "Revising plans and procedures"],
  ["ul", ["Schedule reviews (at least yearly) plus triggers: new regulation, audit findings, system changes, reorganizations.", "Involve users when revising; pilot major changes.", "Communicate and train on the change, update templates and system controls, and retire old versions."]],
  ["h", "Leading change"],
  ["table", ["Model", "Essentials"], [
    ["Kotter's 8 steps", "Urgency → guiding coalition → vision → communicate → remove obstacles → short-term wins → build on gains → anchor in culture"],
    ["ADKAR (Prosci)", "Awareness, Desire, Knowledge, Ability, Reinforcement, for each individual"],
    ["Lewin", "Unfreeze → change → refreeze"]]],
  ["h", "Using technology and strengths in changing markets"],
  ["ul", ["Scan for shifts: new suppliers, technologies, regulations, geopolitics.", "Build on **core competencies** that are hard to copy (supplier relationships, category expertise, data).", "Adopt technology where it strengthens those competencies, such as analytics for faster decisions or digital collaboration with suppliers.", "Run small experiments, then scale what works."]],
  ["trap", "Rolling out a new procedure by email with no training or system support is the classic cause of noncompliance. Change needs communication, enablement and reinforcement."],
  ["terms", [
    ["Kotter's 8-step model", "A change framework from creating urgency to anchoring change in culture."],
    ["ADKAR", "A change model: awareness, desire, knowledge, ability, reinforcement."],
    ["Core competency", "A distinctive capability that gives competitive advantage and is hard to imitate."],
    ["Lewin's change model", "Unfreeze, change, refreeze."]]]
]},

{ id: "LC1", sec: "LC", tasks: ["3-C-1", "3-C-2"], mins: 15,
  title: "Designing the supply organization",
  goal: "Choose and benchmark an organizational structure and role mix that fits the business plan.",
  blocks: [
  ["h", "Structures"],
  ["table", ["Structure", "Strengths", "Weaknesses"], [
    ["Centralized", "Leverage, consistency, expertise, control", "Slower, further from local needs"],
    ["Decentralized", "Responsive, close to users", "Lost leverage, duplication, inconsistent practice"],
    ["Hybrid / center-led", "Central strategy and contracts for leverage categories, local execution", "Needs clear decision rights"]]],
  ["ul", [
    "**Centers of excellence** concentrate expertise (analytics, contracts, sourcing technology).",
    "**Shared services** handle transactional work (P2P, catalog management) at scale, sometimes offshore or outsourced.",
    "**Reporting line:** a CPO reporting to the CEO or CFO usually signals strategic standing; reporting deep in operations can narrow the remit."]],
  ["h", "Benchmarking the function"],
  ["p", "Compare cost of the function as a share of spend, spend under management, savings delivered, cycle times, staffing per $ billion of spend and maturity with peers. Use benchmarks to set targets, not as targets by themselves; context (industry, complexity) matters."],
  ["h", "Role mix"],
  ["ul", ["Shift people from transactional work (automated or in shared services) to strategic roles: category managers, supplier development, analytics, risk and ESG.", "Plan the mix to the business plan: a growth plan may need NPI-focused buyers; a cost plan may need cost engineers and analysts.", "Document roles, skills and career paths."]],
  ["trap", "No structure is best everywhere. Expect the right answer to depend on the business: diversified business units with distinct markets favor more decentralization; common spend favors center-led."],
  ["terms", [
    ["Centralized purchasing", "Supply decisions and authority concentrated in one central group."],
    ["Decentralized purchasing", "Supply decisions made by local units or sites."],
    ["Center-led (hybrid) structure", "Central strategy and leverage with local execution and input."],
    ["Center of excellence", "A team concentrating specialized expertise to support the wider organization."],
    ["Shared services", "Consolidating transactional processes into a dedicated unit serving many parts of the business."],
    ["Spend under management", "Share of spend actively managed by supply management."]]]
]},

{ id: "LC2", sec: "LC", tasks: ["3-C-3", "3-C-4"], mins: 16,
  title: "Performance criteria and the employee lifecycle",
  goal: "Set fair performance measures and manage hiring through separation well and lawfully.",
  blocks: [
  ["h", "Department and individual criteria"],
  ["ul", [
    "Cascade department KPIs (value delivered, spend under management, cycle time, stakeholder satisfaction, risk and ESG goals) into individual goals.",
    "Make goals **SMART** and include behaviors and competencies (collaboration, ethics), not just results.",
    "Use regular check-ins, not just an annual review. Calibrate ratings across managers for fairness."]],
  ["h", "Hiring"],
  ["ul", ["Define the role and competencies first.", "Use structured, **behavioral interviews** (\"Tell me about a time…\") and work samples.", "Ask only job-related questions; questions about age, religion, family plans, disability and other protected characteristics create legal risk."]],
  ["h", "Development, retention and promotion"],
  ["ul", ["Individual development plans, stretch assignments, rotations.", "Retention drivers: growth, recognition, manager quality, fair pay.", "Promote on demonstrated performance and potential against criteria, transparently."]],
  ["h", "Managing poor performance and dismissal"],
  ["ol", ["Clarify expectations and give specific feedback.", "Document issues and support (performance improvement plan with clear goals and dates).", "Apply progressive discipline consistently (verbal, written, final warning).", "Involve HR and follow policy and law before termination; treat the person with dignity."]],
  ["ex", "Worked example: turnover", "Average headcount 40; 6 people left during the year.\nAnnual turnover = 6 ÷ 40 = 15%.\nIf replacing each person costs about half a year's salary of $90,000, turnover cost ≈ 6 × $45,000 = $270,000."],
  ["trap", "Terminating without documentation, warnings or HR involvement is the classic wrong answer, even when the performance problem is real."],
  ["terms", [
    ["SMART goals", "Goals that are specific, measurable, achievable, relevant and time-bound."],
    ["Behavioral interview", "Interview questions about past behavior in specific situations, used to predict future performance."],
    ["Performance improvement plan (PIP)", "A documented plan with goals and deadlines to address underperformance."],
    ["Progressive discipline", "Escalating steps (verbal, written, final warning, termination) applied consistently."],
    ["Calibration", "Managers reviewing ratings together to apply standards consistently."],
    ["Employee turnover rate", "Separations during a period divided by average headcount."]]]
]},

{ id: "LC3", sec: "LC", tasks: ["3-C-5", "3-C-6"], mins: 14,
  title: "Training, coaching and succession",
  goal: "Build capability through training and coaching, and keep key roles covered.",
  blocks: [
  ["h", "Training"],
  ["ul", [
    "Start with a **training needs analysis:** compare required competencies with current skills.",
    "The **70-20-10** guideline: most learning comes from experience (about 70%), then from others (20%), then formal courses (10%).",
    "Evaluate with **Kirkpatrick's four levels:** reaction, learning, behavior and results."]],
  ["h", "Mentoring vs. coaching"],
  ["table", ["", "Mentoring", "Coaching"], [
    ["Focus", "Long-term career and broad development", "Specific skills or performance goals"],
    ["Who", "Usually a more senior person, often outside the reporting line", "Often the manager or a trained coach"],
    ["Style", "Advice and sharing experience", "Questions that help the person find answers"]]],
  ["p", "The **GROW** coaching model: **Goal**, **Reality** (where are you now?), **Options**, **Will** or way forward (what will you do?)."],
  ["h", "Succession planning"],
  ["ol", ["Identify critical roles (high impact, hard to fill).", "Assess candidates, for example on a **nine-box grid** (performance vs. potential).", "Name successors as ready now, ready in 1–2 years, or longer term.", "Close gaps with development plans, rotations and stretch roles.", "Capture knowledge (documented processes, supplier relationships) so it doesn't leave with people.", "Review regularly."]],
  ["trap", "Succession planning isn't just naming one replacement for the CPO. It covers critical roles at several levels and includes development to make successors ready."],
  ["terms", [
    ["Training needs analysis", "Identifying gaps between required and current skills to plan training."],
    ["70-20-10 model", "A guideline that learning comes about 70% from experience, 20% from others and 10% from formal training."],
    ["Kirkpatrick model", "Four levels for evaluating training: reaction, learning, behavior, results."],
    ["GROW model", "A coaching structure: goal, reality, options, will (way forward)."],
    ["Nine-box grid", "A talent tool plotting performance against potential."],
    ["Succession plan", "A plan identifying and developing successors for critical roles."]]]
]}
);
