// Integration sections IC (Supply Planning), ID (Product and Service), IE (Inventory). Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "IC1", sec: "IC", tasks: ["2-C-1", "2-C-2", "2-C-3"], mins: 16,
  title: "Supply planning inside S&OP",
  goal: "Bring supply market facts, supply forecasts and sourcing plans into the S&OP cycle.",
  blocks: [
  ["h", "The monthly S&OP cycle"],
  ["ol", [
    "**Data gathering:** close last month's actuals, refresh statistical forecasts.",
    "**Demand review:** consensus demand plan (unconstrained).",
    "**Supply review:** can operations and suppliers meet it? Capacity, materials, constraints and options.",
    "**Pre-S&OP (reconciliation):** resolve gaps, model scenarios, price them out with finance.",
    "**Executive S&OP:** leaders decide on trade-offs and approve one plan."]],
  ["p", "**Integrated business planning (IBP)** extends S&OP with full financial integration and a longer, strategic horizon. Many exam stems treat them as close cousins."],
  ["h", "Supply management's inputs"],
  ["ul", [
    "**Market conditions:** commodity prices, capacity utilization, lead-time trends, allocation risks, tariffs, labor and logistics conditions.",
    "**Benchmarks:** how cost, lead time and performance compare with peers or industry indices.",
    "**Supply forecasts:** expected availability, price and lead time for key inputs over the planning horizon, reflecting economic cycles and technology shifts (for example component end-of-life or a move to new chip generations).",
    "**Sourcing strategy implications:** when demand rises, which categories need capacity reservations, new sources or longer agreements? When demand falls, how do we avoid excess commitments?"]],
  ["h", "Communicating sourcing strategies from forecasts"],
  ["p", "Translate the demand plan into category actions and share them in language each audience uses: volumes and timing for suppliers; cost, risk and cash for finance; constraints for operations. Make supply risks visible in the S&OP deck. A shortage that appears at executive review with no options attached is a failure of supply planning."],
  ["trap", "S&OP is not a sales forecast meeting. It balances demand, supply and finance at the family level and ends with a decision. If an answer keeps demand, supply and finance in separate plans, it's wrong."],
  ["terms", [
    ["Supply review", "The S&OP step where operations and supply management test whether the demand plan can be supplied and propose options."],
    ["Integrated business planning (IBP)", "An extension of S&OP that fully integrates financial planning and strategy over a longer horizon."],
    ["Benchmarking", "Comparing performance or cost with peers, industry standards or best practice."],
    ["Supply forecast", "A projection of future availability, price and lead time for key inputs."],
    ["Allocation", "A supplier rationing limited output among customers during shortages."]]]
]},

{ id: "IC2", sec: "IC", tasks: ["2-C-4", "2-C-5"], mins: 18,
  title: "Supplier capacity and forecast accuracy",
  goal: "Share forecast data with suppliers, confirm their capacity, and measure forecast error.",
  blocks: [
  ["h", "Managing forecast data with suppliers"],
  ["ul", [
    "Share a **rolling forecast** (for example 12 months, updated monthly) with clear time fences: firm orders in the near term, a planning forecast beyond.",
    "Agree **flexibility bands**, for example ±10% change allowed inside 8 weeks and ±25% inside 16 weeks, and who pays for material bought to forecast.",
    "Confirm **capacity**: ask suppliers to commit in writing, review their capacity models for critical items, and consider **capacity reservation agreements** for constrained parts.",
    "Keep one version of the truth: forecast data flows from the ERP or planning system through EDI or a supplier portal, not spreadsheets in email."]],
  ["h", "Measuring forecast accuracy"],
  ["p", "Define error as **actual − forecast**. A positive error means demand beat the forecast (under-forecast)."],
  ["table", ["Measure", "Formula", "What it tells you"], [
    ["Mean absolute deviation (MAD)", "Σ |error| ÷ n", "Average size of error, in units"],
    ["Mean squared error (MSE)", "Σ error² ÷ n", "Penalizes big errors more"],
    ["Mean absolute percentage error (MAPE)", "Σ (|error| ÷ actual) ÷ n × 100", "Error as a percentage; easy to compare across items"],
    ["Bias (mean error)", "Σ error ÷ n", "Consistent over- or under-forecasting"],
    ["Tracking signal", "Running sum of errors ÷ MAD", "Flags bias; values outside about ±4 need action"]]],
  ["ex", "Worked example", "Month: actual / forecast → error\n1: 100 / 90 → +10\n2: 120 / 110 → +10\n3: 90 / 100 → −10\n4: 110 / 100 → +10\nMAD = (10 + 10 + 10 + 10) ÷ 4 = 10\nBias = (10 + 10 − 10 + 10) ÷ 4 = +5 (under-forecasting)\nTracking signal = 20 ÷ 10 = 2.0 (within ±4)\nMAPE = (10/100 + 10/120 + 10/90 + 10/110) ÷ 4 = 9.6%"],
  ["p", "Report accuracy at the level decisions are made (family for S&OP, item for replenishment), and investigate items with high error *and* high value first."],
  ["trap", "A small MAD does not prove the forecast is unbiased. Errors that are consistently positive show up in bias and the tracking signal, not in MAD."],
  ["terms", [
    ["Rolling forecast", "A forecast that keeps a constant horizon by adding a new period as each period passes."],
    ["Capacity reservation agreement", "A contract in which a supplier holds capacity for a buyer, often for a fee or volume commitment."],
    ["MAD", "Mean absolute deviation: the average absolute forecast error."],
    ["MAPE", "Mean absolute percentage error: the average absolute error as a percentage of actual demand."],
    ["Forecast bias", "A persistent tendency to forecast too high or too low; the average signed error."],
    ["Tracking signal", "Running sum of forecast errors divided by MAD; used to detect bias."]]]
]},

{ id: "ID1", sec: "ID", tasks: ["2-D-1", "2-D-2"], mins: 15,
  title: "Product life cycle and demand strategies",
  goal: "Support marketing strategy across the product life cycle and coordinate how demand is shaped and met.",
  blocks: [
  ["h", "Supply strategy across the life cycle"],
  ["table", ["Stage", "Demand", "Supply focus"], [
    ["Introduction", "Low, uncertain", "Flexibility, early supplier involvement, quality ramp, small lots"],
    ["Growth", "Rising fast", "Capacity, second sources, scaling"],
    ["Maturity", "Stable", "Cost reduction, standardization, efficiency"],
    ["Decline", "Falling", "Last-time buys, inventory run-down, supplier exit, service parts"]]],
  ["h", "Reviewing the portfolio"],
  ["ul", [
    "Supply management joins product and portfolio reviews to flag cost, risk and availability issues early (single-source parts, end-of-life components, long lead times).",
    "**Stage-gate** product development (Robert Cooper) has decision gates where supply input belongs: approved parts, target cost, supplier readiness.",
    "**Design for manufacturability (DFM)** and **design for supply** make products easier and cheaper to build and source.",
    "**SKU rationalization:** prune low-volume, low-margin products and variants that add complexity."]],
  ["h", "Demand strategies"],
  ["ul", [
    "**Demand shaping:** pricing, promotions, bundling and lead-time offers that move demand toward what supply can serve profitably.",
    "**Allocation and available-to-promise (ATP):** when supply is short, decide which customers or channels are served first, and promise only what can be delivered.",
    "**Services:** demand for services can't be stored, so capacity (people, appointments, field technicians) must be planned for peaks, and demand smoothed with scheduling and pricing."]],
  ["trap", "Supply management doesn't own the marketing strategy, but it must test it: a promotion that doubles demand for a part with a 26-week lead time will fail without supply input."],
  ["terms", [
    ["Product life cycle", "Introduction, growth, maturity and decline stages of a product's market life."],
    ["Stage-gate process", "A product development process divided into stages separated by go/kill decision gates."],
    ["Design for manufacturability (DFM)", "Designing products so they are easy and economical to make."],
    ["SKU rationalization", "Reducing the number of products or variants to cut complexity and cost."],
    ["Demand shaping", "Influencing customer demand through price, promotion, product or lead-time choices."],
    ["Available-to-promise (ATP)", "The uncommitted portion of inventory and planned production available to promise to customers."],
    ["Last-time buy", "A final purchase before a component or product is discontinued."]]]
]},

{ id: "ID2", sec: "ID", tasks: ["2-D-3"], mins: 15,
  title: "Process improvement: lean, Six Sigma and constraints",
  goal: "Pick and apply the right improvement method to support organizational goals.",
  blocks: [
  ["table", ["Method", "Core idea", "Signature tools"], [
    ["Lean", "Remove waste and improve flow", "Value stream mapping, 5S, kanban, kaizen, standard work"],
    ["Six Sigma", "Reduce variation and defects", "DMAIC (define, measure, analyze, improve, control), statistics, control charts"],
    ["Theory of constraints", "Improve the bottleneck that limits the system", "Five focusing steps; drum-buffer-rope"],
    ["PDCA (Shewhart/Deming cycle)", "Iterative test-and-learn", "Plan, do, check, act"]]],
  ["h", "The eight wastes (TIMWOODS)"],
  ["p", "**T**ransportation, **I**nventory, **M**otion, **W**aiting, **O**verproduction, **O**verprocessing, **D**efects and unused **S**kills. Overproduction is often called the worst, because it creates most of the others."],
  ["h", "Theory of constraints: five focusing steps"],
  ["ol", ["Identify the constraint.", "Exploit it (get the most from it as it is).", "Subordinate everything else to it.", "Elevate it (add capacity).", "Repeat: find the next constraint."]],
  ["ul", [
    "**Value stream mapping:** draw the current flow of material and information end to end, mark value-added vs. non-value-added time, then design the future state.",
    "**Six Sigma level:** 3.4 defects per million opportunities (allowing for a 1.5-sigma long-term shift). **DMADV** is the variant for designing new processes.",
    "**Kaizen:** small, continuous improvements by the people doing the work; a kaizen event is a focused multi-day workshop."]],
  ["trap", "Improving a non-bottleneck step doesn't raise system output. If a question asks how to increase throughput, look for the answer that targets the constraint."],
  ["terms", [
    ["Lean", "A philosophy of maximizing customer value by eliminating waste and improving flow."],
    ["Six Sigma", "A data-driven method for reducing variation and defects, targeting 3.4 defects per million opportunities."],
    ["DMAIC", "Define, Measure, Analyze, Improve, Control: the Six Sigma improvement cycle."],
    ["Value stream mapping", "A diagram of all steps, material and information flows needed to deliver a product, used to find waste."],
    ["Theory of constraints", "A management approach that improves system performance by focusing on its limiting constraint."],
    ["Kaizen", "Continuous incremental improvement involving everyone."],
    ["5S", "Sort, set in order, shine, standardize, sustain: a workplace organization method."],
    ["PDCA", "Plan-do-check-act: an iterative improvement cycle."]]]
]},

{ id: "IE1", sec: "IE", tasks: ["2-E-1"], mins: 20,
  title: "Inventory fundamentals and optimal levels",
  goal: "Know why inventory exists, what it costs, and how to size it with EOQ and ABC analysis.",
  blocks: [
  ["h", "Types and functions of inventory"],
  ["ul", [
    "**Types:** raw materials, work in process (WIP), finished goods, and MRO (maintenance, repair and operating supplies).",
    "**Functions:** **cycle stock** (from ordering in lots), **safety stock** (buffer against uncertainty), **anticipation stock** (for seasonal peaks or promotions), **pipeline (in-transit) stock**, **decoupling stock** (between operations), and **hedge stock** (ahead of price rises or disruptions)."]],
  ["h", "Inventory costs"],
  ["ul", [
    "**Ordering (setup) cost:** per order, fixed regardless of quantity.",
    "**Carrying (holding) cost:** capital, storage, insurance, taxes, obsolescence, damage. It is often estimated at 20–30% of item value a year, but each company should use its own rate.",
    "**Stockout cost:** lost sales, expediting, downtime, lost goodwill."]],
  ["h", "Economic order quantity"],
  ["p", "EOQ balances ordering cost against carrying cost: **EOQ = √(2DS ÷ H)**, where D is annual demand, S is cost per order and H is carrying cost per unit per year. At EOQ, annual ordering cost equals annual carrying cost."],
  ["ex", "Worked example: EOQ", "D = 12,000 units/yr, S = $90 per order, item cost $25, carrying rate 24% → H = $6.00\nEOQ = √(2 × 12,000 × 90 ÷ 6) = √360,000 = 600 units\nOrders per year = 12,000 ÷ 600 = 20\nAnnual ordering cost = 20 × 90 = $1,800; annual carrying = (600 ÷ 2) × 6 = $1,800"],
  ["h", "ABC analysis"],
  ["p", "Rank items by annual dollar usage. **A items** (about 20% of items, about 80% of value) get tight control and frequent review. **B items** get moderate control; **C items** (many items, little value) get simple rules such as two-bin systems."],
  ["h", "Approaches that lower inventory"],
  ["ul", ["**Just-in-time (JIT):** small, frequent deliveries timed to use.", "**Vendor-managed inventory (VMI):** the supplier monitors and replenishes the buyer's stock.", "**Consignment:** stock at the buyer's site, owned by the supplier until used.", "**Shorter, more reliable lead times:** less safety stock needed.", "**Setup reduction:** smaller economic lots."]],
  ["trap", "EOQ assumes steady demand, a fixed order cost and no quantity discounts. With price breaks, compare total cost (purchase + ordering + carrying) at EOQ and at each break quantity."],
  ["terms", [
    ["Cycle stock", "Inventory that results from ordering in lots larger than immediate need."],
    ["Safety stock", "Extra inventory held to protect against variability in demand or supply."],
    ["Anticipation inventory", "Stock built ahead of expected peaks, promotions or shutdowns."],
    ["Pipeline inventory", "Inventory in transit or in process between locations."],
    ["Carrying cost", "The annual cost of holding inventory, often expressed as a percentage of its value."],
    ["Economic order quantity (EOQ)", "Order size minimizing total ordering and carrying cost: √(2DS/H)."],
    ["ABC analysis", "Classifying items by annual dollar usage to set the level of control."],
    ["Vendor-managed inventory (VMI)", "An arrangement where the supplier monitors and replenishes the customer's inventory."],
    ["MRO", "Maintenance, repair and operating supplies used to run a business but not part of the product."]]]
]},

{ id: "IE2", sec: "IE", tasks: ["2-E-2", "2-E-3"], mins: 18,
  title: "Service levels, safety stock and inventory placement",
  goal: "Set service levels, size safety stock and reorder points, and decide where inventory should sit.",
  blocks: [
  ["h", "Measuring service"],
  ["ul", [
    "**Cycle service level:** the probability of *not* stocking out during a replenishment cycle.",
    "**Fill rate:** the share of demand units filled immediately from stock. Fill rate is usually higher than cycle service level, because a stockout often affects only part of demand.",
    "Set levels by segment: critical customers and high-margin A items get higher service; long-tail C items may run lower or make-to-order."]],
  ["h", "Safety stock and the reorder point"],
  ["p", "With variable demand and a fixed lead time: **safety stock = z × σ(daily demand) × √(lead time in days)** and **reorder point = average daily demand × lead time + safety stock**."],
  ["table", ["Cycle service level", "z"], [["90%", "1.28"], ["95%", "1.65"], ["97.5%", "1.96"], ["99%", "2.33"]]],
  ["ex", "Worked example", "Average demand 40/day, σ = 12/day, lead time 9 days, target 95% (z = 1.65).\nSafety stock = 1.65 × 12 × √9 = 1.65 × 12 × 3 = 59.4 ≈ 60 units\nReorder point = 40 × 9 + 60 = 420 units\nRaising service to 99% (z = 2.33) lifts safety stock to about 84. Each extra point of service costs more inventory than the last."],
  ["h", "Where to put inventory"],
  ["ul", [
    "**Centralize** to pool variability: fewer locations need less total safety stock. The **square root law** says total safety stock scales with √(number of locations), so consolidating 4 warehouses into 1 roughly halves it.",
    "**Decentralize** for speed: stock near customers shortens delivery but needs more total inventory.",
    "**Postponement (delayed differentiation):** hold generic stock and customize late (region-specific power cords, labels, firmware). This pools risk across variants.",
    "**Multi-echelon optimization:** decide inventory across plant, regional DC and local stock together rather than tier by tier."]],
  ["trap", "Higher service always costs more inventory, and the curve gets steep near 100%. On the exam, '100% service' is rarely the right target. The level should fit the customer and industry."],
  ["kestrel", "Kestrel ships to Europe from Minnesota. It holds region-neutral base units in a Netherlands DC and installs the EU power module and language firmware on order. One generic stock now covers twelve country variants."],
  ["terms", [
    ["Cycle service level", "The probability of not running out of stock during a replenishment cycle."],
    ["Fill rate", "The percentage of customer demand met immediately from available inventory."],
    ["Reorder point", "Inventory level that triggers a new order: demand during lead time plus safety stock."],
    ["Square root law", "Total safety inventory scales with the square root of the number of stocking locations."],
    ["Postponement", "Delaying final configuration until demand is known, to pool risk across variants."],
    ["Multi-echelon inventory optimization", "Setting inventory levels across all tiers of a network together."],
    ["Risk pooling", "Reducing total variability, and so inventory, by aggregating demand across locations or products."]]]
]}
);
