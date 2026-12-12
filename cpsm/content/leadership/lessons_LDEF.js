// Leadership sections LD (Technology), LE (Risk) and LF (ESG). Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "LD1", sec: "LD", tasks: ["3-D-1", "3-D-2"], mins: 17,
  title: "The digital roadmap and technology markets",
  goal: "Plan supply management technology in phases with measurable benefits, and judge emerging tools on fit, not hype.",
  blocks: [
  ["h", "Building the roadmap"],
  ["ol", [
    "**Assess maturity:** current processes, data quality, systems and skills.",
    "**Define the target state** from the supply strategy: which capabilities matter most (spend visibility, e-sourcing, contract management, supplier risk, P2P automation, analytics).",
    "**Prioritize** by value and readiness; fix data foundations early.",
    "**Phase it:** quick wins first, then platform work, then advanced capabilities.",
    "**Business case per phase:** costs, benefits, KPIs and owners.",
    "**Measure and adjust:** report benefits against the case."]],
  ["h", "Selecting technology"],
  ["ul", ["Gather requirements from users and IT; weigh configurability, integration with the ERP, security, vendor viability and total cost (licenses, implementation, change management, support).", "Use scripted demos and reference checks, and pilot before full rollout.", "Plan adoption: training, process redesign and governance determine whether value appears."]],
  ["h", "Tracking technology markets"],
  ["table", ["Technology", "Typical supply management use"], [
    ["Analytics and machine learning", "Spend classification, demand and price forecasting, risk scoring"],
    ["Generative AI and AI agents", "Drafting RFPs and contracts, summarizing documents, answering policy questions, supporting negotiations"],
    ["Robotic process automation", "Repetitive data entry and system-to-system tasks"],
    ["Digital twins and simulation", "Modeling network and inventory scenarios"],
    ["IoT and tracking", "Shipment condition and location visibility"],
    ["Blockchain / distributed ledgers", "Traceability and provenance in some chains"],
    ["Cloud procurement suites", "Integrated source-to-pay platforms"]]],
  ["p", "Weigh each against goals: does it solve a real problem in the roadmap, is the market mature enough, what data does it need, and what are the security and governance risks? Hype cycles exaggerate early promise; pilots with measured results cut through it."],
  ["trap", "Technology doesn't fix a broken process or bad data. Roadmaps that start with a tool rather than the capability and data needed are the classic wrong answer."],
  ["terms", [
    ["Digital roadmap", "A phased plan for technology capabilities, tied to strategy, with business cases and measures."],
    ["Digital maturity", "How advanced an organization's processes, data, systems and skills are in using digital tools."],
    ["Generative AI", "AI that produces text, code or other content from prompts."],
    ["Digital twin", "A virtual model of a physical system used for simulation and analysis."],
    ["Hype cycle", "A pattern where expectations for a new technology peak, fall and then settle at realistic levels."],
    ["Total cost of ownership (technology)", "Licenses, implementation, integration, training, support and upgrade costs over the system's life."]]]
]},

{ id: "LD2", sec: "LD", tasks: ["3-D-3"], mins: 13,
  title: "Data-driven decisions",
  goal: "Turn data into decisions with the right analytics, sound data and clear governance.",
  blocks: [
  ["h", "Four kinds of analytics"],
  ["table", ["Type", "Question", "Example"], [
    ["Descriptive", "What happened?", "Spend by category last year"],
    ["Diagnostic", "Why did it happen?", "Why prices rose: mix, index or supplier"],
    ["Predictive", "What will happen?", "Forecast of a commodity price or supplier failure risk"],
    ["Prescriptive", "What should we do?", "Optimal award split or inventory policy"]]],
  ["h", "Data quality"],
  ["p", "Decisions are only as good as the data. Watch **accuracy**, **completeness**, **consistency**, **timeliness** and **uniqueness** (no duplicate suppliers or items). Assign **data owners**, define standards and fix data at the source."],
  ["h", "Making it work"],
  ["ul", ["Dashboards with a few decision-relevant KPIs, drill-downs and clear owners.", "Combine internal data with market data (indices, risk feeds).", "Keep people accountable for decisions: AI and analytics inform judgment; they don't replace it.", "Protect data: access controls, supplier cybersecurity requirements and confidentiality."]],
  ["trap", "More dashboards aren't better decisions. If a stem asks how to improve data-based decisions, look for answers about data quality, ownership and a few actionable metrics."],
  ["terms", [
    ["Descriptive analytics", "Analysis of what has happened."],
    ["Predictive analytics", "Using data and models to forecast what is likely to happen."],
    ["Prescriptive analytics", "Recommending actions, often through optimization or simulation."],
    ["Data governance", "Policies, roles and standards for managing data quality, access and use."],
    ["Master data", "Core shared records, such as suppliers, items and customers, used across systems."]]]
]},

{ id: "LE1", sec: "LE", tasks: ["3-E-1", "3-E-2"], mins: 17,
  title: "Running a supply risk program",
  goal: "Set up enterprise-grade supply risk management and match mitigation to appetite and continuity needs.",
  blocks: [
  ["h", "Program building blocks"],
  ["ul", [
    "**Framework:** align with the company's enterprise risk management (for example COSO ERM or ISO 31000).",
    "**Governance:** risk owners, a risk committee, escalation thresholds and reporting to leadership.",
    "**Process:** identify → assess (likelihood, impact, velocity) → respond → monitor → report.",
    "**Tools:** risk register, heat maps, supplier risk scoring, scenario analysis, monitoring services."]],
  ["h", "Appetite and tolerance"],
  ["p", "**Risk appetite** is the broad amount of risk leadership will accept to pursue its goals. **Risk tolerance** is the acceptable variation for a specific objective (for example 'no more than 2 days of line stoppage per year from supply')."],
  ["h", "Continuity planning"],
  ["ul", [
    "A **business impact analysis (BIA)** finds critical processes and how quickly a disruption hurts.",
    "**Recovery time objective (RTO):** how fast a process must be restored. **Recovery point objective (RPO):** how much data loss is acceptable.",
    "**Business continuity plans** spell out alternates, stock, communications and roles; test them with exercises."]],
  ["ex", "Worked example: is mitigation worth it?", "Disruption probability 10% a year; impact $4M → expected loss $400,000.\nQualifying a second source cuts probability of a major impact to 2%: expected loss $80,000.\nRisk reduction = $320,000 a year; mitigation costs $150,000 a year → net benefit $170,000. Do it.\nIf leadership's tolerance is lower than the remaining exposure, add further mitigation even at a weaker return."],
  ["trap", "Mitigation should match tolerance and value at risk. Spending to remove every risk, or ignoring a risk that exceeds tolerance, are both wrong answers."],
  ["terms", [
    ["Enterprise risk management (ERM)", "An organization-wide approach to identifying, assessing and managing risks to objectives."],
    ["COSO ERM", "A widely used ERM framework from the Committee of Sponsoring Organizations of the Treadway Commission."],
    ["ISO 31000", "International guidance standard for risk management."],
    ["Risk tolerance", "The acceptable level of variation around a specific objective."],
    ["Business impact analysis (BIA)", "Analysis of the effect of disruptions on critical processes over time."],
    ["Recovery time objective (RTO)", "The target time to restore a process after disruption."],
    ["Recovery point objective (RPO)", "The maximum acceptable amount of data loss, measured in time."],
    ["Risk velocity", "How quickly a risk's impact is felt once it occurs."]]]
]},

{ id: "LE2", sec: "LE", tasks: ["3-E-3", "3-E-4", "3-E-5"], mins: 16,
  title: "Regulated materials, compliance tools and audits",
  goal: "Handle hazardous materials lawfully, measure compliance, and resolve audit findings.",
  blocks: [
  ["h", "Regulated materials (U.S. examples)"],
  ["ul", [
    "**OSHA Hazard Communication Standard:** chemical labels and **safety data sheets (SDS)** available to workers, plus training.",
    "**EPA's RCRA:** hazardous waste is regulated 'cradle to grave'. The generator stays responsible through transport and disposal, using manifests and licensed facilities.",
    "**DOT hazardous materials rules** govern shipping.",
    "**E-waste and batteries:** use certified recyclers and keep chain-of-custody records; data-bearing devices need certified destruction.",
    "Supply management's role: approved suppliers and disposal vendors, contract terms, records and audits of disposal partners."]],
  ["h", "Measuring compliance"],
  ["table", ["Tool", "Measures"], [
    ["Contract compliance rate", "Spend through approved contracts and channels"],
    ["PO compliance ('no PO, no pay')", "Invoices with a valid PO before the order"],
    ["Policy exception log", "How often and why rules were bypassed"],
    ["Supplier compliance scorecards", "Certificates, audits, code-of-conduct status"],
    ["Control testing", "Whether key controls (approvals, segregation of duties) actually work"]]],
  ["h", "Audits and findings"],
  ["ul", [
    "Internal audit (and external auditors under **Sarbanes-Oxley** for public companies) test controls such as approval limits, three-way match and **segregation of duties** (the same person shouldn't create a supplier, place the order and approve payment).",
    "Respond to findings with root cause, a **corrective action plan** with owners and dates, and evidence of completion.",
    "Fix the process or system control, not just the individual transaction."]],
  ["trap", "Under RCRA, hiring a disposal contractor doesn't transfer the generator's responsibility. Vet and audit disposal vendors."],
  ["terms", [
    ["Safety data sheet (SDS)", "A standardized document describing a chemical's hazards, handling and emergency measures."],
    ["RCRA", "Resource Conservation and Recovery Act: U.S. law governing hazardous waste from generation to disposal."],
    ["Cradle-to-grave", "Generator responsibility for hazardous waste from creation through final disposal."],
    ["Segregation of duties", "Splitting key steps (such as supplier setup, ordering and payment) among different people to prevent fraud and error."],
    ["Sarbanes-Oxley (SOX)", "U.S. law requiring public companies to maintain and test internal controls over financial reporting."],
    ["Corrective action plan", "A documented response to a finding with root cause, actions, owners and dates."]]]
]},

{ id: "LE3", sec: "LE", tasks: ["3-E-6", "3-E-7", "3-E-8"], mins: 17,
  title: "Volatility, supplier risk monitoring and fraud",
  goal: "Respond to instability, watch suppliers and their sub-tiers, and detect and handle fraud.",
  blocks: [
  ["h", "Responding to instability"],
  ["ul", ["**Scenario planning:** model demand surges, collapses and disruptions; pre-agree playbooks.", "**Flexibility:** flexible contracts (volume bands), dual sources, postponement, strategic buffers for critical items.", "**Sensing:** demand signals, supplier alerts and market indicators feeding S&OP.", "Respond fast but deliberately: allocation rules, customer communication and cost tracking."]],
  ["h", "Monitoring supplier and sub-tier risk"],
  ["ul", ["Map critical sub-tiers (the supplier's suppliers), especially for single-source materials.", "Require flow-down of key terms to subcontractors and notification of changes.", "Use risk feeds (financial, news, geographic, cyber, sanctions) tied to the supplier master.", "Score suppliers and review the high-risk ones regularly with mitigation owners."]],
  ["h", "Fraud"],
  ["p", "The **fraud triangle** (Donald Cressey): **pressure** (a motive), **opportunity** (weak controls) and **rationalization**. Controls mainly reduce opportunity."],
  ["table", ["Scheme", "Red flags"], [
    ["Kickbacks / bribery", "One supplier always wins; buyer resists competition; gifts and hospitality"],
    ["Fictitious (shell) vendors", "Vendor address matches an employee's; PO box only; no web presence; round-number invoices"],
    ["Bid rigging (by suppliers)", "Rotating winners; identical errors in bids; losing bidders become subcontractors"],
    ["Split purchases", "Orders just under approval limits"],
    ["Invoice and payment fraud", "Duplicate invoices; sudden bank-detail change requests (business email compromise)"],
    ["Conflicts of interest", "Undisclosed relationships with suppliers"]]],
  ["ul", ["**Prevent:** segregation of duties, vendor master controls, approval limits, rotation, conflict-of-interest declarations, verifying bank changes by phone to a known number.", "**Detect:** data analytics, audits and an anonymous **hotline**. Tips are typically the most common way occupational fraud is detected.", "**Respond:** preserve evidence, involve legal, compliance and HR, investigate confidentially without tipping off suspects, then fix the control gap."]],
  ["trap", "When fraud is suspected, the buyer shouldn't confront the supplier or employee alone or delete anything. Escalate to legal or compliance, who manage the investigation."],
  ["terms", [
    ["Fraud triangle", "Pressure, opportunity and rationalization: conditions that together enable fraud."],
    ["Kickback", "A payment or benefit to a buyer in return for favoring a supplier."],
    ["Shell (fictitious) vendor", "A fake supplier set up to receive fraudulent payments."],
    ["Split purchase", "Dividing a purchase to stay under approval or bidding thresholds."],
    ["Business email compromise", "Fraud in which criminals impersonate executives or suppliers by email, often to redirect payments."],
    ["Ethics hotline", "A confidential, often anonymous, channel for reporting misconduct."],
    ["Sub-tier supplier", "A supplier to one of your suppliers."]]]
]},

{ id: "LF1", sec: "LF", tasks: ["3-F-1", "3-F-2", "3-F-5"], mins: 17,
  title: "Codes of conduct, supplier diversity and respectful workplaces",
  goal: "Set conduct standards for the company and suppliers, run supplier diversity and inclusion programs, and prevent discrimination and harassment.",
  blocks: [
  ["h", "Codes of conduct"],
  ["ul", [
    "**Internal code:** ethics, conflicts of interest, gifts, confidentiality, fair dealing. ISM publishes Principles and Standards of Ethical Supply Management Conduct.",
    "**Supplier code:** labor and human rights (no forced or child labor, fair wages and hours), health and safety, environment, ethics and anti-corruption, and the right to audit.",
    "Make it enforceable: reference it in contracts, train, collect acknowledgments, audit high-risk suppliers, and define consequences and remediation."]],
  ["h", "Supplier diversity and inclusion"],
  ["ul", [
    "Programs aim to widen the supply base to small and diverse businesses: minority-, women-, veteran-, service-disabled-veteran-, disability- and LGBTQ-owned firms, and small businesses in disadvantaged areas (such as SBA HUBZones).",
    "**Certification** comes from third parties (for example NMSDC for minority-owned and WBENC for women-owned businesses) and from government programs.",
    "**Tier 1** spend is direct with diverse suppliers; **Tier 2** is diverse spend by your prime suppliers that they report to you.",
    "Good practice: capability development and mentoring, outreach, fair access to bids, and measuring results.",
    "**Context changes:** in January 2025, U.S. Executive Order 14173 revoked Executive Order 11246 and ended federal contractors' affirmative-action obligations under it, and many companies reframed programs around small, local or 'supplier inclusion' goals. Requirements differ by jurisdiction and contract (federal small-business subcontracting rules still apply), so check current law and company policy."]],
  ["h", "Anti-discrimination and anti-harassment"],
  ["ul", ["In the U.S., Title VII and related laws, enforced by the EEOC, ban employment discrimination on protected characteristics.", "Have clear written policies, training, multiple reporting channels, prompt and impartial investigation, and no retaliation.", "Extend expectations to supplier staff on your sites and to your own staff's conduct toward suppliers."]],
  ["trap", "A supplier code that is never audited or tied to contract consequences is window dressing. The exam favors enforceable codes with monitoring and remediation."],
  ["terms", [
    ["Supplier code of conduct", "Standards a buyer requires suppliers to meet on labor, safety, environment and ethics."],
    ["Supplier diversity program", "A program to include small and diverse-owned businesses in the supply base."],
    ["Tier 2 diversity spend", "Spend by a company's prime suppliers with diverse suppliers, reported back to the company."],
    ["HUBZone", "An SBA program for small businesses in historically underutilized business zones."],
    ["Retaliation", "Adverse action against someone for reporting misconduct or taking part in an investigation; prohibited."],
    ["EEOC", "U.S. Equal Employment Opportunity Commission, which enforces federal anti-discrimination laws."]]],
  ["src", [["Executive Order 14173 (Federal Register)", "https://www.federalregister.gov/documents/2025/01/31/2025-02097/ending-illegal-discrimination-and-restoring-merit-based-opportunity"]]]
]},

{ id: "LF2", sec: "LF", tasks: ["3-F-3", "3-F-4", "3-F-6"], mins: 18,
  title: "Sustainability, safety and social responsibility",
  goal: "Build sustainability programs, promote health and safety across the supply chain, and run community programs.",
  blocks: [
  ["h", "Greenhouse gas scopes (GHG Protocol)"],
  ["table", ["Scope", "Covers", "Example"], [
    ["Scope 1", "Direct emissions from owned or controlled sources", "Fuel burned in company boilers and vehicles"],
    ["Scope 2", "Indirect emissions from purchased energy", "Purchased electricity, steam, heat"],
    ["Scope 3", "All other value-chain emissions (15 categories)", "Purchased goods and services (category 1), transport, use of sold products"]]],
  ["p", "For most manufacturers, Scope 3, and especially purchased goods, is the largest share, so supply management owns much of the climate agenda. Early estimates often use **spend-based** factors (kg CO₂e per dollar by category); mature programs move to **supplier-specific** data."],
  ["ex", "Worked example: spend-based estimate", "Category spend and factors (kg CO₂e per $): metals $8M × 0.9; plastics $5M × 0.7; services $3M × 0.2.\nEmissions = 7,200 + 3,500 + 600 = 11,300 t CO₂e.\nSwitching half of metals spend to a supplier with a verified 0.5 factor: 4M × (0.9 − 0.5) = 1,600 t less (about 14%)."],
  ["h", "Program tools"],
  ["ul", [
    "**Targets:** science-based targets; supplier engagement goals (share of suppliers with their own targets).",
    "**Circular economy:** design for reuse and recycling, take-back, recycled content, less packaging.",
    "**Life-cycle assessment (LCA):** impact from raw material to end of life.",
    "**Standards:** ISO 14001 (environmental management), ISO 45001 (occupational health and safety), ISO 20400 (sustainable procurement guidance), ISO 26000 (social responsibility guidance; not certifiable).",
    "**Ratings and disclosure:** supplier sustainability ratings and climate disclosure platforms.",
    "**Regulation is moving:** in the EU, the 2026 'Omnibus I' amendments narrowed sustainability reporting (CSRD) to companies with more than 1,000 employees and more than €450 million turnover, and due diligence (CSDDD) to more than 5,000 employees and €1.5 billion, with CSDDD application pushed to 2029. Check current rules for your company."]],
  ["h", "Health and safety in the supply chain"],
  ["ul", ["Prequalify contractors on safety records; require site rules and training for on-site suppliers.", "Include safety in supplier audits, especially in high-risk sectors and regions.", "Track incidents and share lessons."]],
  ["h", "Social responsibility and community outreach"],
  ["p", "Frameworks such as the **UN Global Compact** (ten principles on human rights, labor, environment and anti-corruption) and the **UN Sustainable Development Goals** guide priorities. Supply management contributes through local and small-business sourcing, social enterprises, volunteering and education partnerships. Set goals, measure outcomes, and avoid claims you can't support ('greenwashing')."],
  ["trap", "Scope 3 is not optional background: for most product companies it is most of the footprint, and purchased goods sit in supply management's hands."],
  ["terms", [
    ["Scope 1 emissions", "Direct greenhouse gas emissions from sources a company owns or controls."],
    ["Scope 2 emissions", "Indirect emissions from purchased electricity, steam, heat or cooling."],
    ["Scope 3 emissions", "All other indirect emissions in a company's value chain, including purchased goods."],
    ["Science-based target", "An emissions-reduction target consistent with climate science on limiting warming."],
    ["Circular economy", "An approach that keeps materials in use through reuse, repair, remanufacture and recycling."],
    ["Life-cycle assessment (LCA)", "Analysis of a product's environmental impacts from raw materials to disposal."],
    ["ISO 14001", "International standard for environmental management systems."],
    ["ISO 45001", "International standard for occupational health and safety management systems."],
    ["Greenwashing", "Misleading claims about environmental performance."],
    ["UN Global Compact", "A UN initiative asking companies to follow ten principles on human rights, labor, environment and anti-corruption."]]],
  ["src", [["GHG Protocol: Scope 3 standard", "https://ghgprotocol.org/corporate-value-chain-scope-3-standard"]]]
]}
);
