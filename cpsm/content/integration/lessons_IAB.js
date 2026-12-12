// Integration sections IA (Supply Chain Strategy) and IB (Demand Planning). Original text (CC BY-SA 4.0).
CPSM.lessons.push(
{ id: "IA1", sec: "IA", tasks: ["2-A-1", "2-A-2"], mins: 18,
  title: "Aligning the supply chain with business strategy",
  goal: "Match the supply chain's design to how the business competes and to the kind of product it sells.",
  blocks: [
  ["p", "The Integration exam moves from buying well (Core) to running the whole flow well: plan, source, make, deliver and return. The starting point is fit. A supply chain is good only relative to the strategy it serves."],
  ["h", "Competitive priorities"],
  ["p", "Businesses win orders on a few dimensions: **cost**, **quality**, **delivery speed and reliability**, **flexibility** (volume and mix) and **innovation**. No supply chain is best at all of them at once, so leadership has to choose. The choice drives inventory, capacity, sourcing and network decisions downstream."],
  ["h", "Efficient vs. responsive supply chains"],
  ["p", "Marshall Fisher (Harvard Business Review, 1997) showed that the right supply chain depends on the product's demand pattern."],
  ["table", ["", "Functional products", "Innovative products"], [
    ["Demand", "Stable, predictable", "Uncertain, short life cycles"],
    ["Margins", "Low", "High"],
    ["Right supply chain", "**Efficient:** minimize cost, high utilization, low inventory", "**Responsive:** speed and flexibility, buffer capacity and inventory"],
    ["Supplier choice", "Lowest cost at quality", "Speed, flexibility, quality"]]],
  ["trap", "A mismatch is the classic failure: running an innovative, fast-changing product through a lean, cost-minimizing chain causes stockouts and markdowns. The exam expects you to match chain type to product type."],
  ["h", "Push, pull and the decoupling point"],
  ["ul", [
    "**Push** builds to forecast; **pull** builds to actual demand. Most chains are push upstream and pull downstream.",
    "The **customer order decoupling point** is where forecast-driven work stops and order-driven work starts. Inventory sits there.",
    "**Make-to-stock (MTS):** finished goods built ahead. **Assemble-to-order (ATO):** components stocked, final assembly on order. **Make-to-order (MTO):** production starts on order. **Engineer-to-order (ETO):** design starts on order.",
    "Moving the decoupling point upstream cuts finished-goods inventory but lengthens customer lead time."]],
  ["h", "Structuring the supply chain"],
  ["ul", [
    "**Vertical integration** (own more stages) gives control and protects know-how but adds fixed cost and reduces flexibility. **Outsourcing** does the reverse.",
    "**Network structure:** number, size and location of plants, suppliers and distribution centers.",
    "**Process frameworks:** the SCOR model (APICS/ASCM) describes processes as Plan, Source, Make, Deliver, Return and Enable. The newer SCOR Digital Standard regroups them (Orchestrate, Plan, Order, Source, Transform, Fulfill, Return). Either gives common language and metrics across companies.",
    "**Alignment tools:** cascade corporate goals into supply chain objectives and KPIs; review them in S&OP; use a balanced scorecard so cost targets don't undercut service."]],
  ["kestrel", "Kestrel's high-end particle counters sell in small, unpredictable volumes with high margins: innovative products. Its replacement filters and cables are functional. One chain doesn't fit both. Kestrel runs filters make-to-stock through a distributor, and builds counters assemble-to-order from stocked subassemblies."],
  ["terms", [
    ["Efficient supply chain", "A chain designed to minimize cost for functional products with predictable demand."],
    ["Responsive supply chain", "A chain designed for speed and flexibility for innovative products with uncertain demand."],
    ["Customer order decoupling point", "The point in the flow where forecast-driven activity ends and order-driven activity begins."],
    ["Make-to-stock (MTS)", "Producing finished goods to forecast before customer orders arrive."],
    ["Assemble-to-order (ATO)", "Stocking components or subassemblies and completing final assembly on receipt of an order."],
    ["Engineer-to-order (ETO)", "Designing and producing a product only after an order defines its requirements."],
    ["Vertical integration", "Owning more stages of the supply chain, upstream or downstream."],
    ["SCOR model", "Supply Chain Operations Reference model: a standard process framework and metrics set for supply chains."]]]
]},

{ id: "IA2", sec: "IA", tasks: ["2-A-3"], mins: 12,
  title: "Standardization programs",
  goal: "Run a program that reduces part, material and service variety without hurting performance.",
  blocks: [
  ["p", "Every unique part number carries hidden **complexity cost**: drawings, qualification, inventory, safety stock, supplier management, ERP records and obsolescence. Standardization reduces that variety. The result is fewer, more common items bought in larger volumes."],
  ["h", "What it delivers"],
  ["ul", ["Volume leverage and lower unit prices.", "Less inventory and safety stock, since demand pools on fewer items.", "Faster design and fewer qualification cycles.", "Simpler planning and fewer obsolescence write-offs.", "Better quality from proven parts."]],
  ["h", "How to run the program"],
  ["ol", [
    "**Sponsor and governance:** a cross-functional team (engineering, supply, quality, operations, finance) with an executive sponsor and authority to approve standards.",
    "**Baseline:** count part numbers, near-duplicates and spend; find families (for example cables of similar length and connector).",
    "**Set standards:** preferred parts lists, design rules (\"use these 12 connectors\"), approved materials, standard service specifications.",
    "**Embed in design:** check new designs against the preferred list (a gate in product development); require justification for exceptions.",
    "**Retire the old:** use-up or last-time-buy plans, and update the BOM and ERP.",
    "**Measure:** part count, share of designs using preferred parts, savings, inventory reduction."]],
  ["trap", "Standardization is not \"one size fits all\". If a standard part can't meet a real functional need, forcing it in creates quality and customer problems. The goal is the fewest parts that still meet requirements."],
  ["kestrel", "Kestrel holds 7,000 cable and sensor part numbers. A study finds 1,100 that differ only in length by under 5 cm. The engineering standards board approves a length ladder (25, 50, 75, 100 cm…) for new designs. Existing products convert at their next design change."],
  ["terms", [
    ["Complexity cost", "The hidden costs of maintaining many unique items: engineering, inventory, qualification, administration and obsolescence."],
    ["Preferred parts list", "An approved list of standard components that designers should use by default."],
    ["Part number rationalization", "Reducing duplicate and near-duplicate part numbers to a standard set."],
    ["Commonality", "The use of the same components across multiple products or product families."]]]
]},

{ id: "IA3", sec: "IA", tasks: ["2-A-4"], mins: 16,
  title: "The planning hierarchy and balancing resources",
  goal: "Know how plans cascade from strategy to the shop floor, and how capacity and inventory are balanced against demand.",
  blocks: [
  ["h", "The planning hierarchy"],
  ["table", ["Level", "Horizon and grain", "Question it answers"], [
    ["Business / strategic plan", "Years; dollars", "What markets, products and capacity?"],
    ["Sales and operations planning (S&OP)", "About 18–24 months; product families; monthly cycle", "Do demand, supply and finance balance?"],
    ["Master production schedule (MPS)", "Weeks to months; end items", "What will we build, and when?"],
    ["Material requirements planning (MRP)", "Days to weeks; components", "What parts must we buy or make, and when?"],
    ["Capacity requirements planning and scheduling", "Days; work centers", "Can each work center handle the load?"]]],
  ["ul", [
    "**Rough-cut capacity planning (RCCP)** checks the MPS against key resources before releasing it. **Capacity requirements planning (CRP)** checks MRP's detailed load on every work center.",
    "**MRP logic:** gross requirements from the MPS, exploded through the bill of materials, minus on-hand and scheduled receipts, give net requirements. These are offset by lead time to give planned orders.",
    "**Time fences:** the frozen zone (no changes without approval), the slushy zone (limited changes) and the liquid zone (free to change)."]],
  ["h", "Aggregate planning strategies"],
  ["table", ["Strategy", "How it meets changing demand", "Main cost"], [
    ["Level", "Constant output; inventory absorbs swings", "Inventory carrying, possible backorders"],
    ["Chase", "Output follows demand (hire, lay off, overtime, subcontract)", "Hiring, training, layoffs, overtime"],
    ["Hybrid", "Mix of both", "Balanced"]]],
  ["ex", "Worked example: level vs. chase", "Demand next 4 months: 800, 1,200, 1,400, 600 (total 4,000).\nLevel plan: produce 1,000 a month. Ending inventory: +200, 0, −400 (backorder), 0.\nChase plan: produce exactly 800, 1,200, 1,400, 600. That needs a capacity swing of 800 units between the peak and low months.\nThe choice depends on whether inventory or capacity changes cost more."],
  ["h", "Balancing resources"],
  ["ul", [
    "**Bottlenecks** set system output (theory of constraints). Schedule the bottleneck first and protect it with a buffer.",
    "Inventory, capacity and lead time substitute for each other. Less of one needs more of another to give the same service.",
    "Supply management feeds the plan with supplier capacity, lead times and constraints, and flags shortages early."]],
  ["trap", "MRP plans *dependent* demand (components whose need follows from the end-item schedule). Forecasting is for *independent* demand (end items, service parts). Forecasting components that MRP can calculate is a classic error."],
  ["terms", [
    ["Sales and operations planning (S&OP)", "A monthly cross-functional process that balances demand, supply and financial plans for product families."],
    ["Master production schedule (MPS)", "The plan for which end items will be produced, in what quantities and when."],
    ["Material requirements planning (MRP)", "Calculates component requirements by exploding the MPS through the bill of materials, net of inventory, offset by lead times."],
    ["Rough-cut capacity planning (RCCP)", "A check of the MPS against critical resources before it is finalized."],
    ["Level strategy", "Producing at a constant rate and using inventory or backorders to absorb demand changes."],
    ["Chase strategy", "Changing output each period to match demand."],
    ["Time fence", "A point in the planning horizon that marks where schedule changes become restricted (frozen, slushy, liquid)."],
    ["Bill of materials (BOM)", "A structured list of components and quantities needed to make an item."]]]
]},

{ id: "IB1", sec: "IB", tasks: ["2-B-1", "2-B-2"], mins: 20,
  title: "Demand planning and forecasting",
  goal: "Choose forecasting methods, run consensus demand planning, and understand the bullwhip effect.",
  blocks: [
  ["h", "Demand types"],
  ["ul", [
    "**Independent demand** comes from customers (finished goods, spare parts). It must be forecast.",
    "**Dependent demand** derives from another item's schedule (components). It is calculated by MRP, not forecast."]],
  ["h", "Forecasting methods"],
  ["table", ["Family", "Examples", "Use when"], [
    ["Qualitative", "Sales-force estimates, executive opinion, Delphi method, market research", "New products, little data, turning points"],
    ["Time series", "Naive, moving average, weighted moving average, exponential smoothing, trend and seasonal models", "Stable history, short to medium term"],
    ["Causal", "Regression on drivers (price, promotions, economic indicators)", "Known drivers and data on them"]]],
  ["p", "Time-series data have four components: **trend**, **seasonality**, **cyclical** movement (multi-year economic cycles) and **random** variation."],
  ["ex", "Worked example: exponential smoothing", "Forecast(next) = Forecast(last) + α × (Actual(last) − Forecast(last))\nLast forecast 500, actual 560, α = 0.2 → next = 500 + 0.2 × 60 = 512.\nA higher α reacts faster to change but also chases noise; a lower α is smoother but lags."],
  ["ex", "Worked example: 3-period moving average", "Demand: Jan 420, Feb 380, Mar 440 → April forecast = (420 + 380 + 440) ÷ 3 = 413.3.\nWeighted (0.5 / 0.3 / 0.2, most recent heaviest): 0.5 × 440 + 0.3 × 380 + 0.2 × 420 = 418."],
  ["h", "Consensus demand planning"],
  ["ol", [
    "Start with a statistical baseline.",
    "Add market intelligence: promotions, new products, customer plans, pricing.",
    "Reconcile sales, marketing, finance and operations views into one unconstrained demand plan.",
    "Feed it into supply review and S&OP, where it is checked against capacity."]],
  ["p", "Forecasts are always wrong to some degree. Aggregate forecasts (product families, longer periods) are more accurate than item-level ones. Good planning also states the expected error, not just the number."],
  ["h", "The bullwhip effect"],
  ["p", "Small swings in end-customer demand grow into large swings in orders further up the chain. Lee, Padmanabhan and Whang (1997) named four causes:"],
  ["ul", ["**Demand signal processing:** each tier forecasts from the orders it receives, not true demand.", "**Order batching:** periodic large orders.", "**Price fluctuations:** promotions cause forward buying.", "**Rationing and shortage gaming:** customers inflate orders when supply is short."]],
  ["p", "Remedies: share point-of-sale or consumption data, vendor-managed inventory, smaller and more frequent orders, stable pricing (everyday low price), allocation based on past sales, and **CPFR** (collaborative planning, forecasting and replenishment)."],
  ["trap", "The fix for bullwhip is information sharing and coordination. It is not each tier holding more safety stock, which hides the problem and raises cost."],
  ["kestrel", "Kestrel's distributors order filters in big quarterly batches. The plant sees orders swing ±60%, while end-user consumption varies ±10%. Kestrel gets monthly sell-through data from its top three distributors and shifts to monthly replenishment. The swing in plant orders falls to about ±20%."],
  ["terms", [
    ["Independent demand", "Demand for an item that is not tied to other items, such as finished goods; it must be forecast."],
    ["Dependent demand", "Demand for components that derives from the production schedule of parent items; calculated by MRP."],
    ["Exponential smoothing", "A forecasting method: new forecast = old forecast + α × (actual − old forecast)."],
    ["Moving average", "Forecast equal to the average of the most recent n periods' demand."],
    ["Delphi method", "A qualitative forecasting technique using anonymous, iterative expert rounds to reach consensus."],
    ["Bullwhip effect", "The amplification of demand variability as orders move upstream in a supply chain."],
    ["CPFR", "Collaborative planning, forecasting and replenishment: trading partners jointly plan and share forecasts."],
    ["Seasonality", "A repeating pattern of demand tied to calendar periods."]]]
]}
);
