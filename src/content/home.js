import modMachine from "../assets/image/mod_machine.webp";
import modLine from "../assets/image/mod_line.webp";
import modOee from "../assets/image/oee_card_preview.webp";
import modShift from "../assets/image/mod_shift.webp";
import modMaint from "../assets/image/mod_maint.webp";
import modQuality from "../assets/image/mod_quality.webp";
import modInventory from "../assets/image/mod_inventory.webp";
import modEnergy from "../assets/image/mod_energy.webp";
import modUtilities from "../assets/image/mod_utilities.webp";
import modSafety from "../assets/image/mod_safety.webp";
import prodDashboardImg from "../assets/image/mes_banner.jpg";
import saralCardImg from "../assets/image/saral_test_rig_card.webp";

import {
  Activity,
  BarChart3,
  BellRing,
  Boxes,
  Cable,
  ChartNoAxesCombined,
  ClipboardCheck,
  Factory,
  FileSpreadsheet,
  Gauge,
  Network,
  RadioTower,
  Search,
  ShieldCheck,
  TimerReset,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

/* ──────────────────────────────────────────
   HERO
────────────────────────────────────────── */
export const homeHero = {
  eyebrow: "Factory Automation • DigiQA • Live Monitoring",
  title: "Simplify Factory Operations & Quality Testing",
  description:
    "Aplos Logix helps you monitor machines live, automate product testing, track every unit from production to dispatch, and replace manual paperwork with clear digital reports.",
  services: [
    "Live Production Monitoring",
    "Automated Quality Testing",
    "Product Traceability",
    "Machine Downtime Tracking",
    "Energy Monitoring",
    "Automatic Label Printing",
  ],
  factoryVideo: new URL("../assets/video/homepage_banner.mp4", import.meta.url).href,
  factoryImageMobile: new URL("../assets/video/banner_img.webp", import.meta.url).href,
};

/* ──────────────────────────────────────────
   ANIMATED STATS
────────────────────────────────────────── */
export const animatedStats = [
  { value: 200,  suffix: "+",  label: "Factory Installations",  icon: Factory    },
  { value: 50,   suffix: "K+", label: "Devices Connected",      icon: Network    },
  { value: 99.8, suffix: "%",  label: "System Uptime",          icon: Activity   },
  { value: 24,   suffix: "/7", label: "Live Monitoring",        icon: RadioTower },
];

/* ──────────────────────────────────────────
   SOLUTION MODULES — 6 cards
────────────────────────────────────────── */
export const solutionModules = [
  {
    icon: BarChart3,
    color: "blue",
    badge: "Production",
    categoryLabel: "Production Control",
    image: prodDashboardImg,
    title: "Live Production Monitoring",
    description:
      "Track daily production targets, line output, and operator progress in real time so every order finishes on schedule.",
    to: "/solutions#solutions-grid",
    ctaLabel: "Explore Production Control",
    features: [
      "Daily Order Tracking",
      "Live Line Output",
      "Clear Operator Steps",
      "Real-Time Progress",
    ],
  },
  {
    icon: Network,
    color: "violet",
    badge: "Testing",
    categoryLabel: "SARAL Test Panel",
    image: saralCardImg,
    title: "Quality Inspection & Automated Testing",
    description:
      "Automate product safety and performance checks, block faulty units before packing, and save accurate digital test proof.",
    to: "/test-rig",
    ctaLabel: "Explore Automated Testing",
    features: [
      "Automatic Safety Checks",
      "Instant Pass / Fail Lock",
      "Ready Test Reports",
      "WhatsApp Defect Alerts",
    ],
  },
  {
    icon: Gauge,
    color: "orange",
    badge: "Efficiency",
    categoryLabel: "Downtime & OEE",
    image: modOee,
    title: "Machine Downtime & Efficiency",
    description:
      "See which machines are running or stopped, record stoppage reasons automatically, and improve overall factory productivity.",
    to: "/solutions#oee",
    ctaLabel: "View Downtime Tracking",
    features: [
      "Live Machine Status",
      "Stoppage Reason Logs",
      "Shift Comparisons",
      "Productivity Scorecards",
    ],
  },
  {
    icon: ChartNoAxesCombined,
    color: "emerald",
    badge: "Energy",
    categoryLabel: "Energy Tracking",
    image: modEnergy,
    title: "Factory Energy Monitoring",
    description:
      "Track electricity, water, and utility usage across machines in real time to spot waste and reduce monthly power bills.",
    to: "/solutions#ems",
    ctaLabel: "Explore Energy Monitoring",
    features: [
      "Machine Power Usage",
      "High-Load Warnings",
      "Multi-Meter Tracking",
      "Automated Energy Reports",
    ],
  },
  {
    icon: ClipboardCheck,
    color: "sky",
    badge: "DigiQA",
    categoryLabel: "DigiQA Suite",
    image: modQuality,
    title: "Paperless Quality & Traceability (DigiQA)",
    description:
      "Replace manual paperwork with digital checklists, track every product from assembly to dispatch, and stay audit-ready.",
    to: "/digiqa",
    ctaLabel: "Explore DigiQA Suite",
    features: [
      "Digital Checklists",
      "Serial Number Tracking",
      "Rejection Root Causes",
      "Automatic Label Printing",
    ],
  },
  {
    icon: Wrench,
    color: "rose",
    badge: "Service",
    categoryLabel: "Machine Care",
    image: modMaint,
    title: "Machine Maintenance Tracking",
    description:
      "Plan routine machine servicing ahead of time, notify technicians fast on breakdowns, and prevent sudden stoppages.",
    to: "/solutions#maintenance",
    ctaLabel: "Explore Maintenance Tools",
    features: [
      "Scheduled Servicing",
      "Instant Breakdown Alerts",
      "Repair Task Tracking",
      "Spare Parts Control",
    ],
  },
];

/* ──────────────────────────────────────────
   PLATFORM FEATURES — 10 Shop-Floor Modules
────────────────────────────────────────── */
import {
  Cpu,
  Workflow as IconWorkflow,
  Gauge as IconGauge,
  CalendarCheck,
  Wrench as IconWrench,
  ClipboardCheck as IconClipboardCheck,
  Boxes as IconBoxes,
  Flame,
  Droplets,
  ShieldAlert
} from "lucide-react";

export const platformFeatures = [
  {
    id: "machine-monitoring",
    label: "Machine Monitoring",
    tag: "Machine Monitoring",
    icon: Cpu,
    headline: "A Detailed View of High-Value Assets",
    subHeading: "Monitor equipment (CNC, robotic arm, SWISS, precision etc) in real time to maximize efficiency.",
    image: modMachine,
    subFeatures: [
      { title: "Condition Monitoring", desc: "Access real-time data on the health and performance of industrial equipment." },
      { title: "Machine Performance", desc: "Analyze speed, output, energy consumption, and health indicators to optimize performance." },
      { title: "Machine Uptime/Downtime", desc: "Monitor intervals when the machine is operational (uptime) and non-operational (downtime) to minimize disruptions." },
      { title: "Machine Utilization", desc: "Measure actual operation time against scheduled available hours to optimize production schedules." },
      { title: "Asset Operations", desc: "Monitor real-time asset performance across all active production shifts." },
      { title: "Usage Patterns", desc: "Analyze machine usage patterns for optimized shift allocation and peak output." }
    ]
  },
  {
    id: "line-monitoring",
    label: "Production Line Monitoring",
    tag: "Production Line Monitoring",
    icon: IconWorkflow,
    headline: "Reduce Downtime & Stoppages for Production Efficiency",
    subHeading: "Proactively monitor operations for enhanced productivity and quality control.",
    image: modLine,
    subFeatures: [
      { title: "Line Stoppages", desc: "Gain insights into the cause, duration, and frequency of interruptions." },
      { title: "Cycle Time", desc: "Analyze the time to task completion to identify bottlenecks and optimize workflows." },
      { title: "Planned vs Actual Yield", desc: "Compare projected and actual outputs to assess production planning and enhance overall yield." },
      { title: "Reject Rate", desc: "Assess the percentage of manufactured products that do not meet quality standards and take corrective action." },
      { title: "Production Downtime", desc: "Gain insights into the reasons for interruptions, their duration, and operational impact." },
      { title: "Operator Efficiency", desc: "View operator activities, performance metrics, and task completion rates to enhance productivity." }
    ]
  },
  {
    id: "oee",
    label: "Overall Equipment Effectiveness (OEE)",
    tag: "Overall Equipment Effectiveness",
    icon: IconGauge,
    headline: "Evaluate OEE for Greater Productivity",
    subHeading: "Assess availability, performance efficiency, and quality yield across all lines.",
    image: modOee,
    subFeatures: [
      { title: "Equipment Effectiveness", desc: "Determine the availability, performance, and quality of industrial equipment." },
      { title: "Production Bottlenecks", desc: "Identify process constraints and slowdowns before lines stall." },
      { title: "Benchmarking", desc: "Compare OEE of industrial equipment with established standards to set performance targets." },
      { title: "Asset Performance", desc: "View real-time data on the health, condition, and usage of key shop floor assets." },
      { title: "Productivity", desc: "Optimize workflows and energy efficiency by assessing industrial operations and output." },
      { title: "Availability", desc: "Track assets operational and ready for use to plan scheduled maintenance and avoid unplanned stops." }
    ]
  },
  {
    id: "shift-job",
    label: "Shift & Job Allocation",
    tag: "Shift and Job Allocation",
    icon: CalendarCheck,
    headline: "Keep Track of Shifts, Jobs, and Resources",
    subHeading: "Ensure optimal coordination of employee and equipment shifts based on energy consumption and productivity.",
    image: modShift,
    subFeatures: [
      { title: "Real-time Shift Data", desc: "Continuous monitoring, analysis, and reporting of operational data during work shifts." },
      { title: "Resource Allocation", desc: "Distribution and optimization of personnel, machinery, and materials." },
      { title: "Digital Job Cards", desc: "Digital records containing detailed instructions and work order specs to streamline operations." },
      { title: "Shift Scheduling", desc: "Automation of work shifts for personnel and machines to optimize resource deployment." },
      { title: "Time & Attendance", desc: "Tracking employees' work hours and attendance to enhance productivity and compliance." },
      { title: "Idle vs Productive Time", desc: "Analysis of machine idle time and productive time to enable timely interventions." }
    ]
  },
  {
    id: "maintenance-sla",
    label: "Maintenance & SLAs",
    tag: "Maintenance and SLAs",
    icon: IconWrench,
    headline: "Condition Monitoring, Predictive Maintenance & Work Orders",
    subHeading: "Automate tasks quickly and reduce maintenance costs with Aplos Logix IIoT.",
    image: modMaint,
    subFeatures: [
      { title: "Remote Asset Condition", desc: "Analyze real-time data on asset health and performance from any location." },
      { title: "Predictive Maintenance", desc: "Proactively prevent equipment failures and extend the lifespan of high-value assets." },
      { title: "Mobile Work Orders", desc: "Digitally access detailed work instructions, asset info, and technician assignments." },
      { title: "Scheduled Maintenance", desc: "Proactively schedule maintenance based on machine health to improve reliability." },
      { title: "Asset Repository", desc: "Comprehensive view of your assets to make data-driven maintenance decisions." },
      { title: "Approval Automation", desc: "Enable workflow automation, user authentication, and conditional approvals." }
    ]
  },
  {
    id: "quality-analysis",
    label: "Quality Analysis (DigiQA)",
    tag: "Quality Analysis",
    icon: IconClipboardCheck,
    headline: "Meet Standards with Precision & Compliance",
    subHeading: "Create quality benchmarks and ensure compliance with ISO 9001, IATF 16949, and BIS / IEC standards.",
    image: modQuality,
    subFeatures: [
      { title: "Equipment Health", desc: "Real-time monitoring of machinery condition and performance during testing." },
      { title: "Production Yield", desc: "Measure the quantity and quality of industrial process output relative to input." },
      { title: "Traceability", desc: "Track and record product production history to address quality issues fast." },
      { title: "Regulatory Compliance", desc: "Ensure compliance with ISO 9001, IATF 16949, and BIS / IEC compliance standards to minimize audit risk." },
      { title: "Material Composition", desc: "Accurately monitor material composition to ensure strict quality standards." },
      { title: "Defect Analysis", desc: "Analyze production abnormalities to reduce scrap waste and improve efficiency." }
    ]
  },
  {
    id: "asset-tracking",
    label: "Asset & Inventory Tracking",
    tag: "Asset & Inventory Tracking",
    icon: IconBoxes,
    headline: "Trace Assets & Stock from Source to Shelf",
    subHeading: "Access real-time insights and comprehensive visibility to prevent loss and maximize usage.",
    image: modInventory,
    subFeatures: [
      { title: "Asset Identification", desc: "Gain enhanced visibility of assets and perform maintenance as needed." },
      { title: "Location Tracking", desc: "Track asset locations with BLE, RFID, and GPS to improve logistics and safety." },
      { title: "Stock Availability", desc: "Monitor stock availability to prevent stock-outs and enhance order fulfillment." },
      { title: "Service History", desc: "Document all maintenance and service activities to optimize resource allocation." },
      { title: "Utilization Analysis", desc: "Optimize industrial inventory usage to reduce holding costs." },
      { title: "Geo-fencing", desc: "Set virtual boundaries to trigger specific alerts when assets or equipment move." }
    ]
  },
  {
    id: "energy-sustainability",
    label: "Energy & Sustainability (EMS)",
    tag: "Energy and Sustainability",
    icon: Flame,
    headline: "Optimize Energy Consumption & Reduce Carbon Emissions",
    subHeading: "Monitor and control energy consumption by HVACs, DGs, Chillers, Compressors, and production machines.",
    image: modEnergy,
    subFeatures: [
      { title: "Energy Consumption Patterns", desc: "Data-driven approach to improving energy efficiency and reducing operational costs." },
      { title: "Carbon Emissions", desc: "Measure, track, and manage CO2 release and greenhouse gas emissions." },
      { title: "Waste Generation", desc: "Access real-time insights into industrial waste volumes to reduce environmental impact." },
      { title: "Renewable Energy Sync", desc: "Integrate solar and renewable energy sources into your existing factory layout." },
      { title: "Environmental Conditions", desc: "Measure site air quality, noise, ambient temperature, and humidity." },
      { title: "AI Prediction & Forecasting", desc: "Analyze historical energy demand data to forecast peak load tariffs." }
    ]
  },
  {
    id: "utilities-monitoring",
    label: "Utilities Monitoring",
    tag: "Utilities Monitoring",
    icon: Droplets,
    headline: "Unlock Savings Potential with Smart Utilities",
    subHeading: "Acquire, manage, and report data from power, water, and gas meters, such as voltage, pressure, and leakage.",
    image: modUtilities,
    subFeatures: [
      { title: "Power Quality", desc: "Track voltage stability, frequency, and harmonic distortion to prevent power outages." },
      { title: "Water Usage", desc: "Monitor facility-wide water consumption patterns in real time." },
      { title: "Gas Flow & Pressure", desc: "Measure gas flow rates and pressure levels throughout manufacturing pipelines." },
      { title: "Leak Detection", desc: "Detect water and gas leaks or pressure anomalies instantly to minimize waste." },
      { title: "Demand Planning", desc: "Monitor real-time utility consumption fluctuations and peak demand." },
      { title: "Fault Management", desc: "Proactively detect and correct utility infrastructure anomalies." }
    ]
  },
  {
    id: "safety-controls",
    label: "Safety & Controls (EHS)",
    tag: "Safety and Control",
    icon: ShieldAlert,
    headline: "For Safe and Secure Manufacturing Operations",
    subHeading: "Continually monitor fire safety equipment, sprinkler systems, extinguishers, and emergency sirens.",
    image: modSafety,
    subFeatures: [
      { title: "Sprinkler System Status", desc: "Monitor sprinkler system readiness and pressure status continuously." },
      { title: "Emergency Sirens & Lighting", desc: "Detect emergencies and trigger physical ANDON sirens and evacuation lighting." },
      { title: "Temperature Monitoring", desc: "Monitor thermal anomalies and hazardous hot spots across panels." },
      { title: "Extinguisher Status", desc: "Track fire extinguisher availability and pressure status for rapid intervention." },
      { title: "Smoke & Gas Detection", desc: "Detect smoke, toxic fumes, and gas leaks to notify shop floor personnel immediately." },
      { title: "Remote EHS Monitoring", desc: "Monitor safety compliance and hazard alarms remotely from any device." }
    ]
  }
];

/* ──────────────────────────────────────────
   INDUSTRY & SOLUTION USE CASES — 7 verticals
────────────────────────────────────────── */
export const industryUseCases = [
  {
    industry: "Machine Efficiency & Downtime",
    icon: Gauge,
    color: "orange",
    description:
      "Track live machine speed, production efficiency, and stoppage reasons across every line and shift.",
    metrics: ["+15% Efficiency Gain", "Instant Delay Alerts", "Shift Scorecards"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "Energy & Utility Monitoring",
    icon: Flame,
    color: "emerald",
    description:
      "Monitor electricity, compressed air, and water consumption automatically to spot waste and lower bills.",
    metrics: ["-18% Energy Costs", "Peak Load Warnings", "Meter Reports"],
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "Paperless Quality Control",
    icon: ClipboardCheck,
    color: "blue",
    description:
      "Replace paper inspection sheets with digital checklists, automatic reports, and serial number history.",
    metrics: ["100% Digital Audits", "Zero Paper Logs", "Faster Issue Action"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "White Goods & Appliances",
    icon: Zap,
    color: "blue",
    description:
      "Automated end-of-line safety testing, label printing, and full product tracking for appliance lines.",
    metrics: ["99.2% First Pass Yield", "40% Faster Testing", "100% Tracked"],
    image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "Battery Manufacturing",
    icon: Boxes,
    color: "emerald",
    description:
      "Cell and battery pack tracking, automated test records, and paperless quality history for EV production.",
    metrics: ["Full Pack Tracking", "Automatic Test Capture", "Zero Paper Records"],
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "Automotive Components",
    icon: Factory,
    color: "orange",
    description:
      "Station-by-station inspection history, automated test capture, and part tracking for auto suppliers.",
    metrics: ["Audit-Ready History", "Station Drill-Down", "Auto Daily Reports"],
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85",
  },
  {
    industry: "General Manufacturing",
    icon: Workflow,
    color: "sky",
    description:
      "Automatic machine data collection, downtime monitoring, digital checklists, and daily management reports.",
    metrics: ["15%+ Productivity Lift", "30% Fewer Delays", "Daily Reports Automated"],
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
  },
];

/* ──────────────────────────────────────────
   BENEFITS LIST — 6 items
────────────────────────────────────────── */
export const benefitsList = [
  {
    icon: RadioTower,
    title: "Live Factory Visibility",
    text: "See how every machine, line, and plant is performing right now — no waiting until shift end.",
  },
  {
    icon: TimerReset,
    title: "Faster Problem Solving",
    text: "Instant floor alerts and WhatsApp messages help supervisors fix delays up to 40% faster.",
  },
  {
    icon: FileSpreadsheet,
    title: "Zero Manual Paperwork",
    text: "Automatic daily, shift, and quality reports save hours of manual typing and Excel work.",
  },
  {
    icon: Boxes,
    title: "Complete Product Tracking",
    text: "Trace every finished product and its parts from assembly to final dispatch by serial number.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Lower Energy Bills",
    text: "Real-time power and utility tracking helps factories reduce energy waste by 10–25%.",
  },
  {
    icon: Network,
    title: "Grows With Your Business",
    text: "Start with a single machine or testing station, and expand smoothly across multiple plants.",
  },
];

/* ──────────────────────────────────────────
   SECURITY PILLARS — 4 items
────────────────────────────────────────── */
export const securityPillars = [
  {
    icon: ShieldCheck,
    title: "Safe & Private Data",
    text: "Your factory data stays protected inside your plant network or encrypted during cloud sync.",
  },
  {
    icon: Search,
    title: "Controlled User Access",
    text: "Set clear permissions for operators, supervisors, quality teams, and management.",
  },
  {
    icon: Activity,
    title: "99.8% Reliable Operation",
    text: "Built to keep running smoothly even during internet drops or heavy daily shifts.",
  },
  {
    icon: BellRing,
    title: "Complete Audit Records",
    text: "Every inspection, test pass/fail, and operator change is recorded with date and time.",
  },
];

/* ──────────────────────────────────────────
   INTEGRATION PARTNERS — customer-facing systems
────────────────────────────────────────── */
export const integrationPartners = [
  "Existing Factory Machines",
  "Siemens & Delta PLCs",
  "Allen Bradley & Mitsubishi",
  "Safety & Test Panels",
  "Barcode & QR Scanners",
  "Zebra & Thermal Label Printers",
  "Energy & Utility Meters",
  "SAP / Tally / ERP Systems",
  "Factory TV Displays",
  "WhatsApp & Email Alerts",
  "Digital Gauges & Sensors",
  "Automated Assembly Lines",
];

/* ──────────────────────────────────────────
   CUSTOMER TESTIMONIALS — 3 quotes
────────────────────────────────────────── */
export const customerTrustQuotes = [
  {
    quote:
      "Aplos Logix gave us complete visibility of our production floor. OEE improved by 18% in the first quarter after go-live.",
    name: "Production Head",
    company: "Leading White Goods Manufacturer, Pune",
    initials: "PH",
  },
  {
    quote:
      "The label printing and traceability module alone saved us 4 hours of daily manual work across all our assembly lines.",
    name: "Quality Manager",
    company: "Automotive Component Supplier, Gurugram",
    initials: "QM",
  },
  {
    quote:
      "Implementation was fast and the support team understood our shop-floor realities. I'd recommend Aplos Logix to any manufacturer.",
    name: "Plant Manager",
    company: "Battery Pack Assembler, Bangalore",
    initials: "PM",
  },
];

/* ──────────────────────────────────────────
   HOW IT WORKS — 3-Step Factory Rollout
────────────────────────────────────────── */
export const implementationSteps = [
  {
    step: "01",
    icon: Cable,
    accent: "cyan",
    title: "Connect Your Machines & Stations",
    text: "We connect cleanly to your existing factory machines, energy meters, safety testers, scanners, and label printers without disturbing daily production.",
    tags: ["Existing Machines", "Safety Testers", "Meters & Printers"],
  },
  {
    step: "02",
    icon: Cpu,
    accent: "blue",
    title: "Collect Data & Check Quality",
    text: "Production counts, test measurements, and checks are captured automatically against product quality rules — and stay safe even if internet drops.",
    tags: ["Automatic Checks", "Error Prevention", "Safe Local Storage"],
  },
  {
    step: "03",
    icon: RadioTower,
    accent: "orange",
    title: "Track Live, Print & Report",
    text: "Supervisors see live factory status, verified products receive labels automatically, and management receives daily reports and instant WhatsApp alerts.",
    tags: ["Live Dashboards", "Product Tracking", "WhatsApp & Excel"],
  },
];

/* ──────────────────────────────────────────
   PRE-SALES FAQ — 5 Common Buyer Questions
────────────────────────────────────────── */
export const homeFaqs = [
  {
    question: "Can Aplos Logix work with our older machines and existing factory equipment?",
    answer:
      "Yes. Our setup connects smoothly to both modern automated lines and older factory machines, energy meters, and test stations without replacing the equipment you already use.",
  },
  {
    question: "What happens on the shop floor if our factory internet stops working?",
    answer:
      "Testing, quality checks, label printing, and machine data collection keep running inside your factory automatically. As soon as your connection returns, everything syncs cleanly.",
  },
  {
    question: "Can we keep everything inside our factory network instead of the cloud?",
    answer:
      "Yes. You can run the system inside your factory network for internal IT control, use secure cloud access to monitor multiple plants from anywhere, or combine both.",
  },
  {
    question: "Does it connect with safety test panels, barcode scanners, and label printers?",
    answer:
      "Yes. DigiQA and our SARAL test panels work directly with electrical safety testers, barcode/QR scanners, and industrial label printers so only PASS-verified products get labelled.",
  },
  {
    question: "How can we get started or see a live demo for our plant?",
    answer:
      "Click Book a Live Demo or Request Factory Study to share what you manufacture and what challenges you want to solve. Our team will walk you through a tailored demo.",
  },
];
