import {
  Activity,
  BarChart3,
  BellRing,
  Boxes,
  ClipboardCheck,
  Factory,
  FileSpreadsheet,
  Gauge,
  Network,
  PanelTop,
  QrCode,
  RadioTower,
  Search,
  ShieldCheck,
  Siren,
  TimerReset,
  Workflow,
  Zap,
  ChartNoAxesCombined,
  Cpu,
  Database,
  LineChart,
  Sliders,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
  Layers,
  Wrench,
  TrendingDown,
  Sparkles,
  CalendarCheck,
  AlertTriangle,
  Flame,
  Droplets,
  Radio,
  Boxes as InventoryIcon,
  ShieldAlert,
  SlidersHorizontal,
  Smartphone
} from "lucide-react";

export const solutionsHero = {
  title: "Factory Automation & Quality Solutions",
  eyebrow: "Factory Automation • DigiQA • Live Monitoring",
  description:
    "Solve production delays, manual quality errors, machine downtime, and paper reporting. Connect your machines, test stations, and operators into one easy-to-use system.",
  image:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=90",
};

export const whatWhyHowData = {
  what: {
    title: "What Does Aplos Logix Do for Your Factory?",
    subtitle: "Complete Factory Software & Testing Solutions",
    text: "Aplos Logix connects directly with your factory machines, safety test panels, energy meters, and barcode printers so you can monitor output live, automate product quality testing, track every unit, and eliminate paper logbooks.",
    highlights: [
      "Works with both new and existing factory machines",
      "Tracks live machine output, delays, and stoppage reasons",
      "Automates electrical safety and performance testing",
      "Tracks every finished product by serial number from line to dispatch"
    ]
  },
  why: {
    title: "Why Do Manufacturers Switch to Aplos Logix?",
    subtitle: "Spot Delays Early, Cut Errors & Save Hours Daily",
    text: "Paper inspection sheets, manual registers, and isolated machines hide production delays and cause costly mistakes. Our solutions capture data automatically, stop faulty units before packing, and send instant alerts.",
    highlights: [
      "Spot machine stoppages early and fix issues faster",
      "Remove hours of manual daily Excel and register writing",
      "Track full production & test history for every serial number",
      "Monitor electricity and water usage to lower utility bills"
    ]
  },
  how: {
    title: "How Do We Set It Up in Your Plant?",
    subtitle: "Simple 3-Step Rollout Without Stopping Production",
    text: "We connect our setup alongside your running equipment so your daily production lines stay active — starting with one line or test station and expanding at your pace.",
    highlights: [
      "1. Understand Your Line: We visit and review your machines, test panels, and reports.",
      "2. Connect & Configure: Our team connects cleanly to your equipment and sets up rules.",
      "3. Go Live & Train Staff: Your team starts using live screens, labels, and daily reports."
    ]
  }
};

export const pipelineSteps = [
  {
    step: "01",
    name: "CONNECT",
    icon: Cpu,
    title: "Connect Machines & Meters",
    desc: "Link assembly machines, energy meters, barcode scanners, and safety test benches without replacing your current setup.",
    color: "blue"
  },
  {
    step: "02",
    name: "COLLECT",
    icon: Database,
    title: "Automatic Data Capture",
    desc: "Capture production counts, cycle speed, test measurements, and operator records automatically with zero manual typing.",
    color: "violet"
  },
  {
    step: "03",
    name: "TRACK",
    icon: LineChart,
    title: "Live Efficiency & Quality",
    desc: "Monitor machine productivity, spot exact delay causes, and block faulty parts from moving forward on the line.",
    color: "orange"
  },
  {
    step: "04",
    name: "ACT",
    icon: Sliders,
    title: "Print Labels & Alert Teams",
    desc: "Send instant WhatsApp alerts on delays or failures, print labels automatically for passed goods, and email daily reports.",
    color: "emerald"
  }
];

export const architectureStages = [
  {
    id: "collect",
    step: "STEP 01",
    tag: "CONNECT",
    title: "Automatic Machine & Station Data Collection",
    subtitle: "Collect accurate counts, speeds, and test values directly from your shop floor",
    icon: Database,
    accent: "blue",
    img1: "procPhoto1",
    img2: "procPhoto2",
    features: [
      { title: "Works With Your Machines", desc: "Connects cleanly to major factory machines, counters, controllers, and older equipment." },
      { title: "Automatic Signal & Sensor Reading", desc: "Captures temperature, pressure, cycle speed, current, and part counts without manual entry." },
      { title: "Test Panel Connection", desc: "Reads pass/fail values directly from safety, electrical, leak, and performance testers." },
      { title: "Barcode & QR Scanning", desc: "Links every scan automatically to the right model, batch, and shift order." }
    ]
  },
  {
    id: "connect",
    step: "STEP 02",
    tag: "PROTECT",
    title: "Reliable Shop-Floor Control & Offline Safety",
    subtitle: "Keep lines running smoothly even when internet or power fluctuates",
    icon: Cpu,
    accent: "violet",
    img1: "procPhoto3",
    img2: "procPhoto4",
    features: [
      { title: "Instant Local Validation", desc: "Checks product quality limits right at the station with zero wait time for operators." },
      { title: "Protected Data Transfer", desc: "Sends production and quality records safely inside your factory network or to cloud dashboards." },
      { title: "Works Even Offline", desc: "Keeps saving production and test data locally if internet disconnects, then syncs later." },
      { title: "Easy Multi-Plant Setup", desc: "Monitor one station, a single factory, or multiple plants from one account." }
    ]
  },
  {
    id: "analyze",
    step: "STEP 03",
    tag: "MONITOR",
    title: "Live Production, Downtime & Energy Visibility",
    subtitle: "Clear dashboards that show exactly what is happening on every line",
    icon: LineChart,
    accent: "orange",
    img1: "procPhoto5",
    img2: "procPhoto6",
    features: [
      { title: "Live Machine Efficiency (OEE)", desc: "Track running time, speed, and good output across every machine, line, and shift." },
      { title: "Clear Delay & Stoppage Reasons", desc: "See why machines stopped most often so supervisors can fix recurring problems." },
      { title: "Factory Energy Monitoring", desc: "Track electricity, compressed air, and water use to spot energy waste and lower bills." },
      { title: "Complete Serial Number History", desc: "Search any product serial number to see all its assembly checks and test results." }
    ]
  },
  {
    id: "act",
    step: "STEP 04",
    tag: "ACT & PRINT",
    title: "Instant Alerts, Label Printing & ERP Sync",
    subtitle: "Turn shop-floor status into immediate team action and clean records",
    icon: Sliders,
    accent: "emerald",
    img1: "procPhoto1",
    img2: "procPhoto4",
    features: [
      { title: "WhatsApp & Floor TV Alerts", desc: "Notify supervisors via WhatsApp, SMS, and shop-floor TV displays the moment a line stops." },
      { title: "Automatic Label Printing", desc: "Print QR, barcode, MRP, and rating-plate labels only after a unit passes all checks." },
      { title: "Business System Integration", desc: "Sync production and dispatch totals smoothly with SAP, Tally, and your existing ERP." },
      { title: "Error-Proof Quality Locking", desc: "Stop failed or unchecked products from moving to packing automatically." }
    ]
  }
];

export const manufacturingTypes = {
  discrete: {
    title: "Discrete & Assembly Manufacturing",
    desc: "Fast-moving assembly lines that need serial-number tracking, automated product testing, digital checklists, and automatic label printing.",
    sectors: [
      "Washing Machines & Dryers",
      "Refrigerators & Deep Freezers",
      "Air Conditioners & Cooling Systems",
      "Kitchen Appliances & Microwaves",
      "Water Purifiers & Home Products",
      "TVs & Consumer Electronics",
      "Electric Motors, Fans & Pumps",
      "EV Battery Packs & Automotive Parts"
    ]
  },
  process: {
    title: "Process & Component Manufacturing",
    desc: "Continuous production plants that need live machine monitoring, downtime tracking, energy monitoring, planned servicing, and automated daily reports.",
    applications: [
      "Plastic Injection Molding",
      "CNC & Precision Machining",
      "Industrial Press Lines",
      "Utility & Cooling Systems",
      "Battery Cell Production",
      "Power & Energy Tracking",
      "Live Production Output",
      "Planned Machine Servicing"
    ]
  }
};

export const supportedBrands = [
  "Siemens", "Allen Bradley", "Mitsubishi", "Schneider",
  "ABB", "Beckhoff", "Fanuc", "Omron", "Hitachi", "Delta", "Makino", "Mazak"
];

export const supportedProtocols = [
  "Factory Machines", "Safety Test Panels", "Barcode Scanners", "Label Printers",
  "Energy Meters", "SAP & Tally ERP", "Shop-Floor TVs", "Digital Sensors"
];

export const holisticModules = [
  {
    id: "machinemonitoring",
    tag: "Machine Monitoring",
    title: "See Every Machine Running Status Live",
    subheading: "Monitor machines and high-value equipment in real time so you spot slowdowns and delays immediately.",
    imageKey: "modMachine",
    icon: Gauge,
    points: [
      { name: "Live Machine Health", text: "See at a glance which machines are active, idle, or stopped." },
      { name: "Output & Speed Tracking", text: "Compare actual cycle speed against your target for every shift." },
      { name: "Running vs Stop Time", text: "Measure real running hours vs idle time to raise output." },
      { name: "Daily Capacity Usage", text: "Know how well scheduled machine hours are being used." },
      { name: "Multi-Line Overview", text: "Check machine performance across lines from one screen." },
      { name: "Shift Pattern Insights", text: "Spot which shifts perform best and where extra help is needed." }
    ]
  },
  {
    id: "productionlinemonitoring",
    tag: "Line & Floor Displays",
    title: "Track Assembly Lines & Cut Stoppages",
    subheading: "Spot line bottlenecks early, guide operators clearly, and show live targets on shop-floor TV boards.",
    imageKey: "modLine",
    icon: Factory,
    points: [
      { name: "Stoppage Alerts", text: "Know immediately when a line stops, for how long, and why." },
      { name: "Cycle Time Tracking", text: "Spot slow stations holding back the rest of your assembly line." },
      { name: "Target vs Actual Output", text: "Display hourly planned targets vs finished counts on floor TVs." },
      { name: "Rejection Tracking", text: "See defect counts by station and take fast corrective action." },
      { name: "Delay Impact View", text: "Measure total units lost due to waiting, setup, or breakdowns." },
      { name: "Station Progress", text: "Track operator task completion and shift output clearly." }
    ]
  },
  {
    id: "overallequipmenteffectiveness",
    tag: "Machine Efficiency (OEE)",
    title: "Improve Factory Productivity With Clear OEE Tracking",
    subheading: "Measure uptime, production speed, and good-part percentage automatically across every machine and shift.",
    imageKey: "modOee",
    icon: BarChart3,
    points: [
      { name: "Automatic Efficiency Score", text: "Calculate uptime, speed, and quality automatically without Excel." },
      { name: "Spot Production Losses", text: "Find hidden delays and repeated short stops holding output back." },
      { name: "Shift & Line Comparison", text: "Compare performance across shifts, machines, and plants easily." },
      { name: "Top Delay Reasons", text: "Rank your biggest stoppage causes so teams fix what matters first." },
      { name: "Higher Output Without New Machines", text: "Recover lost capacity from existing equipment." },
      { name: "Planned Schedule Alignment", text: "Plan orders around true machine availability." }
    ]
  },
  {
    id: "shiftsandjobsallocation",
    tag: "Daily Reports & Orders",
    title: "Track Daily Orders, Shifts & Automated Reports",
    subheading: "Replace manual end-of-shift Excel sheets with automatic production summaries and digital job records.",
    imageKey: "modShift",
    icon: CalendarCheck,
    points: [
      { name: "Automated Shift Reports", text: "Send production, rejection, and delay summaries automatically by email or Excel." },
      { name: "Work Order Progress", text: "Track how many units are completed and pending for every order." },
      { name: "Digital Job Instructions", text: "Show clear product specifications and steps right at the workstation." },
      { name: "Shift Planning", text: "Organize operator and machine shifts cleanly around daily targets." },
      { name: "Idle vs Active Summary", text: "See productive running time vs idle time for every shift." },
      { name: "One-Click Export", text: "Download clean Excel and PDF reports anytime for reviews." }
    ]
  },
  {
    id: "maintenanceandsla",
    tag: "Machine Maintenance",
    title: "Schedule Machine Servicing & Respond Faster to Breakdowns",
    subheading: "Plan routine maintenance ahead of time, notify technicians fast, and avoid sudden breakdowns.",
    imageKey: "modMaint",
    icon: Wrench,
    points: [
      { name: "Maintenance Reminders", text: "Get automatic reminders before routine servicing is due." },
      { name: "Prevent Unexpected Stops", text: "Catch early warning signs before a machine breaks down mid-shift." },
      { name: "Mobile Repair Tasks", text: "Send repair details straight to technician phones on breakdowns." },
      { name: "Usage-Based Care", text: "Schedule servicing based on actual machine running hours." },
      { name: "Complete Repair History", text: "Keep past servicing, parts changed, and repair notes in one place." },
      { name: "Faster Approval Flow", text: "Track repair completion and supervisor sign-offs digitally." }
    ]
  },
  {
    id: "qualityanalysis",
    tag: "Paperless Quality (DigiQA)",
    title: "Automate Quality Checks & Eliminate Manual Error",
    subheading: "Ensure every product meets quality and safety standards with digital checklists, testing, and serial tracking.",
    imageKey: "modQuality",
    icon: ShieldCheck,
    points: [
      { name: "Guided Digital Checklists", text: "Operators follow clear on-screen checks instead of paper clipboards." },
      { name: "First-Pass Yield Tracking", text: "See how many units pass all checks the first time without rework." },
      { name: "Full Serial History", text: "Store every check and measurement against each product serial number." },
      { name: "Ready Compliance Audits", text: "Stay prepared for customer and safety audits with zero paper search." },
      { name: "Automatic Label Locking", text: "Print QR and rating labels only after all quality checks PASS." },
      { name: "Defect Analysis", text: "Spot recurring defect patterns early to cut scrap and rework." }
    ]
  },
  {
    id: "assetandinventorytracking",
    tag: "Product & Stock Tracking",
    title: "Track Parts & Finished Goods From Assembly to Dispatch",
    subheading: "Know exactly which components went into which product and trace every unit across stations.",
    imageKey: "modInventory",
    icon: InventoryIcon,
    points: [
      { name: "Serial & Batch Lookup", text: "Find any unit’s full factory journey in seconds by serial number." },
      { name: "Station-to-Station Tracking", text: "Follow assemblies cleanly from first stage through final packing." },
      { name: "Stock Visibility", text: "Avoid sudden stock shortages or misplaced work-in-progress." },
      { name: "Part Linking", text: "Link key sub-parts and motors to the final product serial number." },
      { name: "Dispatch Verification", text: "Verify every box contains passed, inspected goods before shipping." },
      { name: "Fast Warranty Support", text: "Resolve customer complaints fast using recorded production proof." }
    ]
  },
  {
    id: "energyandsustainability",
    tag: "Energy Monitoring",
    title: "Reduce Energy Waste & Lower Monthly Factory Bills",
    subheading: "Track electricity usage across machines, air compressors, cooling systems, and lines in real time.",
    imageKey: "modEnergy",
    icon: Zap,
    points: [
      { name: "Machine-Wise Power Tracking", text: "See which lines or utilities consume the most electricity." },
      { name: "Peak Load Alerts", text: "Get warned before heavy demand spikes trigger utility penalties." },
      { name: "Idle Energy Waste", text: "Spot machines left running and drawing power during non-working hours." },
      { name: "Solar & Generator Sync", text: "Compare grid power, DG backup, and solar generation side by side." },
      { name: "Energy Cost Per Unit", text: "Understand how much energy each finished product consumes." },
      { name: "Automated Energy Reports", text: "Share clean daily and monthly energy summaries automatically." }
    ]
  },
  {
    id: "utilitiesmonitoring",
    tag: "Utility Monitoring",
    title: "Monitor Power, Water, Gas & Air Utilities Easily",
    subheading: "Collect live readings from plant meters automatically to catch leaks, pressure drops, and waste.",
    imageKey: "modUtilities",
    icon: Droplets,
    points: [
      { name: "Voltage & Power Health", text: "Catch voltage drops or power issues early before equipment trips." },
      { name: "Water Usage Tracking", text: "Monitor daily plant water flow across departments automatically." },
      { name: "Air & Gas Pressure", text: "Track compressed air and gas flow continuously across lines." },
      { name: "Early Leak Detection", text: "Notice unusual off-shift water or air usage right away." },
      { name: "Department Usage Split", text: "Track utility usage separately by building, line, or utility room." },
      { name: "Anywhere Access", text: "Check plant utility status from office desks or mobile devices." }
    ]
  },
  {
    id: "safetyandcontrol",
    tag: "Plant Safety Monitoring",
    title: "Keep Factory Safety Systems Monitored 24/7",
    subheading: "Stay alerted on temperature spikes, smoke sensors, and emergency safety readiness across your shop floor.",
    imageKey: "modSafety",
    icon: ShieldAlert,
    points: [
      { name: "Fire & Water Pressure Checks", text: "Ensure safety water lines and systems maintain safe pressure." },
      { name: "Instant Warning Sirens", text: "Trigger visible floor lights and sirens immediately during alerts." },
      { name: "Heat & Panel Temperature", text: "Spot overheating motors or electrical panels before damage occurs." },
      { name: "Remote Safety Overview", text: "Verify safety checks across areas from one screen." },
      { name: "Safety Equipment Checks", text: "Keep digital inspection logs of fire extinguishers and exits." },
      { name: "Smoke & Gas Warnings", text: "Send urgent mobile alerts if sensors detect smoke or gas leaks." }
    ]
  }
];

export const operationalOutcomes = {
  increase: ["Asset Lifecycle", "Machine Efficiency", "Production Revenue"],
  improve: ["Operator Productivity", "Machine Uptime", "Product Quality Yield"],
  optimize: ["Machine Utilization", "Maintenance Cycles", "Shift Output"],
  transform: ["Manufacturing Operations", "Workforce Efficiency", "Digital Factory Culture"],
  reduce: ["Unplanned Downtime", "Energy & Waste Costs", "Paperwork & Manual Logs"]
};

export const solutionCards = [
  {
    icon: ChartNoAxesCombined,
    title: "Factory Energy Monitoring",
    text: "Track electricity and utility consumption across machines in real time to lower monthly power bills.",
    badge: "Energy",
    category: "energy",
    status: "Live Tracking",
    to: "/solutions#ems",
    features: ["Power & Peak Load Tracking", "Voltage & Power Health Logs", "Automated Energy Reports"]
  },
  {
    icon: ClipboardCheck,
    title: "Paperless Quality & Checklists (DigiQA)",
    text: "Replace paper inspection forms with guided digital checklists, root-cause tracking, and audit records.",
    badge: "Quality",
    category: "quality",
    status: "Audit Ready",
    to: "/digiqa",
    features: ["Digital Quality Checklists", "Defect Tracking & Follow-Up", "Complete Audit History"]
  },
  {
    icon: Gauge,
    title: "Machine Efficiency (OEE)",
    text: "Monitor machine uptime, speed, and good-part output across every line and shift automatically.",
    badge: "OEE & Losses",
    category: "oee",
    status: "Live Tracking",
    to: "/solutions#oee",
    features: ["Uptime, Speed & Quality View", "Automatic Stoppage Tracking", "Line & Shift Comparisons"]
  },
  {
    icon: TimerReset,
    title: "Machine Downtime Monitoring",
    text: "Record machine stoppage reasons and durations automatically so supervisors solve delays faster.",
    badge: "Downtime",
    category: "oee",
    status: "Instant Alerts",
    to: "/solutions#oee",
    features: ["Clear Stoppage Reasons", "Short-Stop Detection", "Top Delay Summaries"]
  },
  {
    icon: QrCode,
    title: "Automatic Label Printing",
    text: "Print QR, barcode, MRP, and rating-plate labels automatically from verified PASS test results.",
    badge: "Traceability",
    category: "quality",
    status: "Pass-Gated Print",
    to: "/case-studies",
    features: ["QR & Barcode Printing", "Rating Plate & MRP Labels", "Zero Duplicate Labels"]
  },
  {
    icon: FileSpreadsheet,
    title: "Automated Daily Reports",
    text: "Deliver shift and daily production, quality, downtime, and rejection reports automatically with zero manual typing.",
    badge: "Reporting",
    category: "energy",
    status: "Auto Excel / PDF",
    to: "/solutions#shiftsandjobsallocation",
    features: ["End-of-Shift Reports", "One-Click Excel Export", "Daily Summary Emails"]
  },
  {
    icon: RadioTower,
    title: "Automatic Machine Data Collection",
    text: "Collect live machine status, part counts, temperature, and sensor readings directly from the shop floor.",
    badge: "Live Streams",
    category: "energy",
    status: "Live Data",
    to: "/solutions#machinemonitoring",
    features: ["Automatic Count Capture", "Live Gauge Screens", "Heat & Pressure Monitoring"]
  },
  {
    icon: Siren,
    title: "Floor Displays & WhatsApp Alerts",
    text: "Show live targets on shop-floor TVs and send instant WhatsApp alerts when lines stop or quality drops.",
    badge: "Alerts",
    category: "oee",
    status: "WhatsApp / TV Live",
    to: "/solutions#andon",
    features: ["Instant WhatsApp & SMS Alerts", "Factory TV Status Boards", "Automatic Escalation Rules"]
  },
  {
    icon: PanelTop,
    title: "SARAL Automated Quality Testing",
    text: "Run electrical safety and performance checks automatically before packing, with instant pass/fail locking.",
    badge: "Testing",
    category: "quality",
    status: "Safety Gate",
    to: "/test-rig",
    features: ["Automatic Safety Checks", "Speed & Load Validation", "Serial-Linked Test Proof"]
  },
];

export const essentialCapabilities = [
  { id: "conn", icon: Cpu, name: "Machine Connection", desc: "Connects cleanly to both modern automated equipment and older factory machines." },
  { id: "wf", icon: Workflow, name: "Smart Quality Rules", desc: "Automatic pass/fail checks, station locks, and clear operator workflows." },
  { id: "alert", icon: Siren, name: "Instant Alerts", desc: "WhatsApp, SMS, email, and floor siren alerts when a machine stops or fails." },
  { id: "sec", icon: ShieldCheck, name: "Safe Data Storage", desc: "User-level permissions, local factory network storage, and full activity history." },
  { id: "daq", icon: Database, name: "Automatic Data Capture", desc: "Records production counts, test readings, and machine status automatically." },
  { id: "vis", icon: Gauge, name: "Live Floor Screens", desc: "Factory TV displays, shift dashboards, and multi-plant management views." },
  { id: "ana", icon: LineChart, name: "Clear Reports", desc: "Automatic efficiency scorecards, top delay reasons, and energy trends." },
  { id: "mod", icon: Boxes, name: "Product Tracking", desc: "Links every component and test result to the final product serial number." },
  { id: "int", icon: Network, name: "Business Integration", desc: "Syncs production and dispatch numbers cleanly with SAP, Tally, and ERP." },
  { id: "mob", icon: Smartphone, name: "Mobile Alerts & Tasks", desc: "Repair tasks, breakdown alerts, and daily shift summaries on mobile." }
];

export const powerfulModules = [
  {
    icon: Boxes,
    title: "Product & Test Rules",
    text: "Set up product models, inspection steps, and quality limits once.",
  },
  {
    icon: ClipboardCheck,
    title: "Digital Checklists",
    text: "Record every check digitally across stations, shifts, and operators.",
  },
  {
    icon: Search,
    title: "Serial Number Search",
    text: "Look up any product’s complete quality and test history in seconds.",
  },
  {
    icon: Gauge,
    title: "Machine Efficiency",
    text: "Track running hours, line speed, and output efficiency automatically.",
  },
  {
    icon: TimerReset,
    title: "Delay Analysis",
    text: "See exact stoppage reasons and fix recurring machine delays faster.",
  },
  {
    icon: BellRing,
    title: "WhatsApp Alerts",
    text: "Send instant alerts to supervisors on line stops or failed tests.",
  },
  {
    icon: Network,
    title: "Component-to-Product Tracking",
    text: "Link sub-assemblies and critical parts to each finished unit.",
  },
  {
    icon: ShieldCheck,
    title: "User Permissions",
    text: "Control who can view, approve, or change records at every station.",
  },
  {
    icon: FileSpreadsheet,
    title: "One-Click Excel Export",
    text: "Download formatted daily and monthly reports inside your factory network.",
  },
];

export const productionTests = [
  {
    icon: ShieldCheck,
    title: "Safety Check Panel",
    text: "Automate electrical safety validation before products go to packing.",
  },
  {
    icon: Gauge,
    title: "Speed & Load Check",
    text: "Verify motor RPM, wattage, and running performance automatically.",
  },
  {
    icon: Activity,
    title: "Balance & Runout Check",
    text: "Measure mechanical balance and concentricity within limits.",
  },
  {
    icon: ClipboardCheck,
    title: "Final Dispatch Lock",
    text: "Only units passing every test receive labels and dispatch approval.",
  },
];

export const solutionBenefits = [
  {
    icon: FileSpreadsheet,
    title: "Less Manual Paperwork",
    stat: "90%",
    text: "Automated logs and reports remove daily typing and manual errors.",
  },
  {
    icon: Activity,
    title: "Faster Issue Response",
    stat: "3x",
    text: "Instant WhatsApp and floor alerts get teams on site right away.",
  },
  {
    icon: Network,
    title: "Complete Product Tracking",
    stat: "100%",
    text: "Follow every serial number, part, and test record from start to dispatch.",
  },
  {
    icon: Factory,
    title: "Live Factory Visibility",
    stat: "24/7",
    text: "Monitor machines, lines, shifts, and plants clearly from anywhere.",
  },
  {
    icon: Boxes,
    title: "Fast Setup",
    stat: "48h",
    text: "Start with one station or line and expand smoothly as your factory grows.",
  },
];
