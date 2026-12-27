import modOee from "../assets/image/oee_card_preview.webp";
import maintCardImg from "../assets/image/maint_card_preview.webp";
import digiqaCardImg from "../assets/image/digiqa_card_preview.webp";
import energyCardImg from "../assets/image/energy_card_preview.webp";
import prodDashboardImg from "../assets/image/prod_card_preview.webp";
import saralCardImg from "../assets/image/saral_test_rig_card.webp";

import {
  Activity,
  BarChart3,
  BellRing,
  Boxes,
  Cable,
  ChartNoAxesCombined,
  ClipboardCheck,
  Cpu,
  Factory,
  FileSpreadsheet,
  Flame,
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
    image: energyCardImg,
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
    image: digiqaCardImg,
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
    image: maintCardImg,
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
    industry: "White Goods & Home Appliances",
    icon: Zap,
    color: "blue",
    description:
      "Automated end-of-line safety testing, load checks, rating-plate printing, and serial tracking for washing machines, refrigerators, ACs, coolers, fans & kitchen appliances.",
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
    phase: "Step 01 • Connect",
    icon: Cable,
    accent: "cyan",
    title: "Connect Your Machines & Stations",
    text: "We connect cleanly to your existing factory machines, energy meters, safety testers, scanners, and label printers without disturbing daily production.",
    outcome: "Zero production downtime during setup",
    tags: ["Existing Machines", "Safety Testers", "Meters & Printers"],
  },
  {
    step: "02",
    phase: "Step 02 • Verify",
    icon: Cpu,
    accent: "blue",
    title: "Collect Data & Check Quality",
    text: "Production counts, test measurements, and checks are captured automatically against product quality rules — and stay safe even if internet drops.",
    outcome: "Catches faulty units before packing",
    tags: ["Automatic Checks", "Error Prevention", "Safe Local Storage"],
  },
  {
    step: "03",
    phase: "Step 03 • Act",
    icon: RadioTower,
    accent: "orange",
    title: "Track Live, Print & Report",
    text: "Supervisors see live factory status, verified products receive labels automatically, and management receives daily reports and instant WhatsApp alerts.",
    outcome: "Live visibility & automated daily reports",
    tags: ["Live Dashboards", "Product Tracking", "WhatsApp & Excel"],
  },
];

/* ──────────────────────────────────────────
   PRE-SALES FAQ — 7 Common Buyer Questions
────────────────────────────────────────── */
export const homeFaqs = [
  {
    question: "Which home appliances can be tested with the SARAL automated test panel?",
    answer:
      "SARAL test panels automate electrical safety and performance checks (Earth Continuity, High Voltage, Insulation Resistance, Leakage Current, Low-Voltage Start, Wattage, and RPM) for washing machines, refrigerators, air conditioners, air coolers, ceiling fans, kitchen chimneys, mixer grinders, irons, vacuum cleaners, and water heaters per IS 302-1 and IEC 60335.",
  },
  {
    question: "How does automatic rating-plate and QR label printing stop faulty home appliances from shipping?",
    answer:
      "DigiQA and SARAL lock the barcode and label printer to real-time test results. Only units that pass every required safety and performance check receive their rating-plate, MRP, or QR label automatically — preventing duplicate or unverified dispatch.",
  },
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
