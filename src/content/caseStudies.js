import {
  Activity,
  BarChart3,
  ClipboardCheck,
  FileSpreadsheet,
  Gauge,
  Network,
  QrCode,
  RadioTower,
  Search,
  ShieldCheck,
  TimerReset,
  Workflow,
} from "lucide-react";

export const caseStudiesHero = {
  eyebrow: "Real Customer Results",
  title: "How Factories Solve Daily Production & Quality Challenges",
  description:
    "See how manufacturers use Aplos Logix to automate testing, track every product by serial number, print accurate QR labels, and replace scattered spreadsheets with clear daily reports.",
};

export const caseStudies = [
  {
    tag: "Case Study 01",
    title: "White Goods Manufacturing — Digital Quality Checks & Product Tracking",
    summary:
      "A connected end-of-line quality setup that links product identity, model test limits, automated safety checks, PASS/FAIL blocking, WhatsApp alerts, and daily reporting.",
    challenge:
      "Test records were scattered across stations and paper files, making it slow to look up product history and tiring to prepare daily quality reports manually.",
    solution:
      "DigiQA connected barcode scanning, product rules, and automated safety/performance test panels — saving every check under the product serial number and generating daily reports automatically.",
    industry: "White Goods & Home Appliances",
    image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1400&q=90",
    modules: ["DigiQA", "Serial Search", "SARAL Test Panel", "Auto Reports", "Floor Alerts", "Product Tracking"],
    outcomes: [
      "Complete searchable quality history for every product serial number",
      "Consistent automatic test checking for every model variant",
      "Daily and shift quality reports created automatically",
      "Live rejection and station status visible right on the shop floor",
    ],
    flow: ["Scan Serial", "Load Model Rules", "Run Auto Tests", "Check Limits", "Save History", "Print & Alert"],
  },
  {
    tag: "Case Study 02",
    title: "Rotating Components — Unified Testing & Reliability History",
    summary:
      "One organized system combining balancing, runout, and reliability test results so quality and production teams can check a part's full history from a single screen.",
    challenge:
      "Balancing, runout, and lab reliability numbers sat in separate machines and manual logs, slowing down quality investigations and combined reporting.",
    solution:
      "Aplos Logix brought machine measurements, automated pass/fail results, and lab records together around the part serial number with instant search and easy export.",
    industry: "Automotive / Precision Components",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=90",
    modules: ["Live Data", "Balancing Checks", "Runout History", "Lab Records", "Serial Search", "Daily Reports"],
    outcomes: [
      "All process and lab history linked clearly to each part serial number",
      "Much faster root-cause checks when balancing or runout fails",
      "Clear dashboard with instant search, filters, and Excel export",
      "No more manually merging files from multiple test benches",
    ],
    flow: ["Scan Part", "Capture Readings", "Verify Pass/Fail", "Add Lab Record", "Search Anytime", "Export Report"],
  },
  {
    tag: "Case Study 03",
    title: "QR & Product Labelling — Error-Free Batch Printing & Tracking",
    summary:
      "A controlled QR and barcode labelling workflow that prevents duplicate prints, tracks approved active batches, resumes safely after pauses, and exports verified dispatch lists.",
    challenge:
      "High-volume QR label batches needed strict control to prevent duplicate QR codes, avoid printing from wrong batches, and track printed vs pending counts cleanly.",
    solution:
      "Our system manages approved label batches automatically, blocks duplicate QR codes, prints strictly from active verified jobs, and keeps clean batch completion records.",
    industry: "Regulated Product Labelling",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=90",
    modules: ["Batch Control", "QR Label Printing", "Print Queue", "Duplicate Prevention", "Progress Tracking", "Verified Export"],
    outcomes: [
      "Strict label printing strictly from approved active production batches",
      "Zero duplicate QR labels across queued and printed runs",
      "Live visibility of batch size, pending counts, and printed totals",
      "Clean, verified export records ready for dispatch and compliance",
    ],
    flow: ["Load Batch", "Verify Unique Codes", "Approve Batch", "Queue Print", "Print Labels", "Export Records"],
  },
];

export const caseStudyProcess = [
  { step: "01", title: "Understand", text: "Study your line workflow, current paperwork, test stations, and daily pain points." },
  { step: "02", title: "Connect", text: "Connect cleanly with your existing machines, testers, scanners, and label printers." },
  { step: "03", title: "Simplify", text: "Set up digital checklists, product rules, live screens, and automatic reports." },
  { step: "04", title: "Improve", text: "Use clear delay, rejection, and efficiency views to keep improving daily output." },
];

export const deliveredSolutions = [
  { icon: ClipboardCheck, title: "DigiQA Quality", text: "Paperless inspections and audit-ready records" },
  { icon: Gauge, title: "Machine Efficiency", text: "Live uptime, running speed, and output tracking" },
  { icon: TimerReset, title: "Downtime Tracking", text: "Clear stoppage reasons and faster issue resolution" },
  { icon: FileSpreadsheet, title: "Daily Reports", text: "Automated shift and daily summaries with zero typing" },
  { icon: QrCode, title: "Serial Tracking", text: "Product and part tracking across every station" },
  { icon: RadioTower, title: "Live Floor Data", text: "Real-time machine and tester status anywhere" },
  { icon: BarChart3, title: "Clear Trends", text: "Shift comparisons, top delays, and quality insights" },
  { icon: Workflow, title: "Automation", text: "Queue, alert, validation and reporting workflows" },
  { icon: Search, title: "Fast Search", text: "Serial-wise product and test history retrieval" },
  { icon: ShieldCheck, title: "Controlled Access", text: "Role-based screens and secure operational actions" },
  { icon: Network, title: "Integration", text: "Machine, database and API connectivity" },
  { icon: Activity, title: "Monitoring", text: "Status, alarms and KPI visibility" },
];
