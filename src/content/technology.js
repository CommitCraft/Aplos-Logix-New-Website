import {
  Activity,
  BarChart3,
  BellRing,
  Cable,
  CloudCog,
  Code2,
  Database,
  Factory,
  FileSpreadsheet,
  Gauge,
  GitBranch,
  HardDrive,
  Lock,
  MonitorSmartphone,
  Network,
  PanelTop,
  QrCode,
  RadioTower,
  RefreshCcw,
  Router,
  ServerCog,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import technologyBanner from "../assets/image/technology.webp";

export const technologyHero = {
  eyebrow: "How It Works",
  title: "Built to Connect Your Factory — Safely & Reliably",
  highlight: "From Shop-Floor Machine to Clear Daily Decisions",
  description:
    "Designed to work smoothly with your existing factory machines, test panels, label printers, and business systems — so your team sees reliable live data with zero disruption.",
  image: technologyBanner,
};

export const technologyStats = [
  { value: "LOCAL", label: "Works even if internet drops" },
  { value: "LIVE", label: "Real-time factory visibility" },
  { value: "SYNC", label: "Connects with ERP & Excel" },
  { value: "FLEXIBLE", label: "Plant network or cloud" },
];

export const architectureLayers = [
  {
    icon: BellRing,
    title: "Alerts, Reports & Management View",
    text: "Keep supervisors and plant leaders informed with live floor screens, instant WhatsApp alerts, and automatic daily reports.",
    bullets: ["WhatsApp & Floor Alerts", "Shop-Floor TV Boards", "Automated Daily Reports", "Management Summaries"],
  },
  {
    icon: MonitorSmartphone,
    title: "Quality, Production & Energy Software",
    text: "Give operators and quality teams clean, easy-to-use screens for digital checklists, testing, tracking, and efficiency.",
    bullets: ["DigiQA & Digital Checklists", "Production & Downtime", "Serial Number Tracking", "Energy & Maintenance"],
  },
  {
    icon: Database,
    title: "Safe Record Storage & Validation",
    text: "Keep complete, searchable production and test history organized safely for customer audits and quick lookups.",
    bullets: ["Complete Test History", "Duplicate Prevention", "Daily Auto Backups", "Fast Serial Lookup"],
  },
  {
    icon: Router,
    title: "Reliable Shop-Floor Data Capture",
    text: "Collect machine counts and test measurements right beside your lines so work continues uninterrupted even if network cuts happen.",
    bullets: ["Automatic Data Capture", "Offline Continuity", "Safe Data Transfer", "Automatic Re-Sync"],
  },
  {
    icon: Factory,
    title: "Your Factory Machines & Equipment",
    text: "Connect directly to the physical equipment already running on your floor without replacing your machines.",
    bullets: ["Production Machines", "SARAL Test Panels", "Barcode & Label Printers", "Energy & Utility Meters"],
  },
];

export const protocols = [
  "Existing Machines",
  "Safety Test Panels",
  "Barcode Scanners",
  "Label Printers",
  "Energy Meters",
  "SAP & Tally ERP",
];

export const integrationSources = [
  { icon: Factory, title: "Factory Machines", text: "Automatic part counts, machine running status, speed, and delay reasons." },
  { icon: PanelTop, title: "Safety & Test Panels", text: "Safety, speed, balance, and performance test pass/fail results." },
  { icon: QrCode, title: "Scanners & Printers", text: "Scan product barcodes and print QR or rating labels automatically." },
  { icon: Gauge, title: "Meters & Sensors", text: "Electricity, compressed air, water usage, and temperature readings." },
  { icon: FileSpreadsheet, title: "Existing Records", text: "Bring in product lists and targets cleanly from existing Excel files." },
  { icon: Network, title: "ERP & Business Systems", text: "Sync daily output and dispatch records cleanly with SAP, Tally, and ERPs." },
];

export const dataPipeline = [
  { step: "01", title: "Connect", text: "Link machines, test benches, scanners, and meters safely." },
  { step: "02", title: "Check", text: "Verify product rules and catch out-of-limit values early." },
  { step: "03", title: "Protect", text: "Save data safely on site even if internet drops." },
  { step: "04", title: "Track", text: "Match every test and step to the product serial number." },
  { step: "05", title: "Store", text: "Keep organized records ready for customer audits anytime." },
  { step: "06", title: "Display", text: "Show clear live targets on factory TVs and dashboards." },
  { step: "07", title: "Act", text: "Print labels, send WhatsApp alerts, and share daily reports." },
];

export const deploymentModes = [
  {
    icon: HardDrive,
    title: "Inside Your Factory Network",
    text: "Runs completely inside your own plant network for fast local speed and full internal control.",
    bestFor: "Plants preferring private internal control with zero external dependency",
  },
  {
    icon: GitBranch,
    title: "Factory + Cloud Combined",
    text: "Runs locally on the shop floor while syncing clear summaries to management dashboards online.",
    bestFor: "Multi-plant teams wanting both shop-floor safety and remote visibility",
  },
  {
    icon: CloudCog,
    title: "Cloud Access",
    text: "Monitor multiple plants, test stations, and daily reports easily from any office or mobile browser.",
    bestFor: "Distributed factories wanting one shared view across locations",
  },
];

export const techStack = [
  { icon: Workflow, title: "Automation Flows" },
  { icon: Database, title: "Safe Storage" },
  { icon: RadioTower, title: "Live Sync" },
  { icon: ServerCog, title: "Local Resilience" },
  { icon: Code2, title: "Clean Interfaces" },
  { icon: MonitorSmartphone, title: "Multi-Device Ready" },
  { icon: Network, title: "ERP Connectors" },
  { icon: CloudCog, title: "Cloud Ready" },
];

export const technologyHighlights = [
  { icon: Cable, title: "Works With Existing Equipment", text: "Connects cleanly to your current machines and test benches without stopping lines." },
  { icon: Router, title: "Non-Stop Shop-Floor Operation", text: "Testing and data capture keep working smoothly even when factory internet drops." },
  { icon: Workflow, title: "Automated Error Prevention", text: "Only checked, passed products move forward to label printing and packing." },
  { icon: Database, title: "Audit-Ready Records", text: "Cleanly organized quality and production history ready to export in seconds." },
  { icon: ShieldCheck, title: "Private & Controlled Access", text: "Role-based permissions protect records across operators, supervisors, and management." },
  { icon: Activity, title: "Clear Live Visibility", text: "Instant production, downtime, and energy screens designed for quick daily decisions." },
];

export const reliabilityFeatures = [
  { icon: Lock, title: "User Access Control", text: "Control who can view, edit, or approve checks based on factory role." },
  { icon: RefreshCcw, title: "Offline Continuity", text: "Records stay safe on site during internet drops and sync automatically later." },
  { icon: Database, title: "Accurate Data Checks", text: "Prevent duplicate serial numbers, skipped checks, and manual typing mistakes." },
  { icon: Users, title: "Full Audit History", text: "Every test, operator check, and time stamp stays saved for customer reviews." },
];

export const technologyBenefits = [
  { icon: ShieldCheck, title: "Dependable", text: "Built to run smoothly across 24/7 factory shifts." },
  { icon: BarChart3, title: "Scalable", text: "Start with one machine or station and grow at your pace." },
  { icon: Network, title: "Easy Integration", text: "Works smoothly alongside existing plant tools and ERPs." },
  { icon: Gauge, title: "Practical Design", text: "Focused on solving daily operational challenges simply." },
];
