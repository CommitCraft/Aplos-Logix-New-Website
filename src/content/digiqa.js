import { Activity, BarChart3,ChartNoAxesCombined, BellRing, Boxes, ClipboardCheck, FileSpreadsheet, Gauge, Network, PanelTop, QrCode, RadioTower, Search, ShieldCheck, Siren, TimerReset, Users, Workflow, Zap } from "lucide-react";
import digiqa_image from "../assets/image/digi_qa_banner.svg"
export const digiqaHero = {
  title: "DigiQA — Paperless Quality, Testing & Product Tracking",
  description: "DigiQA replaces manual logbooks and quality registers on the factory floor. Track inspections, link automated test results to serial numbers, print labels only for passed items, and look up complete product history in seconds.",
  image: digiqa_image,
  bullets: ["Paperless Quality Checks", "End-to-End Serial Tracking", "Automatic Reports & Alerts"],
};

export const digiqaModules = [
  { icon: Boxes, title: "Product & Test Rules Setup", text: "Set product specifications, tolerances, drawings, and station check steps in one place.", preview: "Model WM-1002 • Active Rules" },
  { icon: ClipboardCheck, title: "Paperless Station Records", text: "Capture every operator check digitally with date, time, measured value, and PASS/FAIL status.", preview: "ST-01 • 14:45 • 97.6 • PASS" },
  { icon: Search, title: "Serial Number Search", text: "Enter any serial number to see every test result, operator, and station record immediately.", preview: "SN: 24WM00123546 • Status: PASS" },
  { icon: Siren, title: "Floor Alert Displays", text: "Show live station status, running lines, and quality callouts on factory TV boards.", preview: "Running 20 • Stopped 2 • Alerts 2" },
  { icon: FileSpreadsheet, title: "Automated Daily Reports", text: "Generate shift, daily, rejection, and efficiency reports automatically in Excel or PDF.", preview: "Daily Report • Ready in Excel" },
  { icon: BellRing, title: "Instant WhatsApp Alerts", text: "Notify supervisors via WhatsApp immediately when defects or quality limits fail.", preview: "Alert: High Reading • ST-03 • 10:02" },
  { icon: Network, title: "Component-to-Product Tracking", text: "Link key sub-assemblies and components to the finished unit’s serial number.", preview: "Unit A-1000 → Part B-2000 → C-3000" },
  { icon: ShieldCheck, title: "User Permissions", text: "Assign clear access rights for operators, quality engineers, supervisors, and managers.", preview: "Admin • Quality Team • Operator" },
  { icon: FileSpreadsheet, title: "One-Click Factory Excel Export", text: "Download filtered production and quality reports safely inside your plant network.", preview: "Factory Network • Export Ready" },
  {
    icon: ChartNoAxesCombined,
    title: "Energy Tracking Add-On",
    text: "Monitor line power usage and peak loads alongside production runs.",
    preview: "Load 142 kW • Normal Status",
  },
  { icon: ClipboardCheck, title: "Quality Audits & Issue Follow-Up", text: "Track inspection plans, failed units, corrective actions, and customer audit readiness.", preview: "Open Issues 18 • Resolved 98.2%" },
  { icon: Gauge, title: "Efficiency & Yield View", text: "See production speed, uptime, and first-pass quality yield by line and shift.", preview: "Efficiency 92.1% • Quality 98.2%" },
  { icon: TimerReset, title: "Downtime Reason Tracking", text: "Record why lines stopped and track repair response time to prevent repeat delays.", preview: "Stops Tracked • Faster Fixes" },
  { icon: RadioTower, title: "Live Machine & Tester Readings", text: "Capture live speed, pressure, current, and load values automatically from testers.", preview: "RPM 1450 • Current 12.5A • Pressure 5.2 bar" },
  {
    icon: QrCode,
    title: "Automatic Label Printing",
    text: "Print QR, barcode, MRP, and rating-plate labels automatically only after a product passes.",
    preview: "Check Passed → Print Label → Dispatch",
  },
];

export const digiqaTests = [
  { icon: ShieldCheck, title: "Electrical Safety Checks", text: "Automate high-voltage, insulation, and earth safety checks." },
  { icon: Gauge, title: "Speed & Motor Testing", text: "Verify motor and fan RPM accuracy automatically." },
  { icon: Activity, title: "Balance & Runout Checks", text: "Check rotating alignment and mechanical precision." },
  { icon: ClipboardCheck, title: "Final Dispatch Gate", text: "Block failed units and approve only passed products." },
];

export const digiqaManage = [
  { icon: Boxes, title: "Product Models", text: "Manage products, variants, and rules." },
  { icon: ClipboardCheck, title: "Quality Limits", text: "Set pass/fail tolerances clearly." },
  { icon: Workflow, title: "Workstations", text: "Define assembly and test check order." },
  { icon: Gauge, title: "Test Parameters", text: "Set test values, units, and limits." },
  { icon: Users, title: "Operators", text: "Manage staff access and shift roles." },
  { icon: Activity, title: "Work Shifts", text: "Configure shift timings cleanly." },
  { icon: ClipboardCheck, title: "Defect Logs", text: "Track rejections and fixes taken." },
  { icon: FileSpreadsheet, title: "Daily Reports", text: "Auto-create shift and daily summaries." },
  { icon: Network, title: "Serial History", text: "Search any product’s full history fast." },
  { icon: RadioTower, title: "Live Machine Data", text: "View real-time tester and machine values." },
  { icon: Gauge, title: "Efficiency & Delays", text: "Track output and stoppage trends." },
  { icon: Boxes, title: "Saved Test Proof", text: "Store all past test reports securely." },
  { icon: BellRing, title: "Instant Alerts", text: "Send WhatsApp alerts on failures." },
  { icon: ShieldCheck, title: "Audit Readiness", text: "Stay ready for customer inspections." },
  { icon: BarChart3, title: "Live Dashboards", text: "Clear visual status for factory teams." },
];
