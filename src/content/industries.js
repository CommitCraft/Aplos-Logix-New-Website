import {
  Activity,
  BarChart3,
  ClipboardCheck,
  Factory,
  FileSpreadsheet,
  Gauge,
  QrCode,
  RadioTower,
  ShieldCheck,
  Siren,
  TimerReset,
  Workflow,
  Zap,
 
} from "lucide-react";
import industryBanner from "../assets/image/industry.webp";

export const industriesHero = {
  title: "Industries We Help",
  highlight: "Practical Solutions. Real Results.",
  description:
    "Aplos Logix helps factories across industries automate quality checks, track every product from start to dispatch, cut unplanned machine downtime, and view live output clearly.",
  image: industryBanner,
};

export const industryCards = [
  {
    title: "White Goods & Home Appliances",
    text: "Automated safety testing, load & RPM validation, rating-plate label printing, and live line monitoring for washing machines, refrigerators, ACs, air coolers, fans, chimneys & kitchen appliances.",
    image:
      "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1000&q=85",
  },

  {
    title: "Battery Manufacturing",
    text: "Serial-number tracking for cells and packs, automated testing records, and paperless quality checks for EV batteries.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85",
  },

  {
    title: "Automotive Components",
    text: "Station-by-station inspection records, automated testing capture, and live line status for automotive suppliers.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=85",
  },

  {
    title: "General Manufacturing",
    text: "Automatic machine data collection, downtime tracking, digital checklists, and daily management reports.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85",
  },

  {
    title: "Production & Assembly Lines",
    text: "Live target vs output screens, factory TV alerts, operator checklists, and instant delay notifications.",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1000&q=85",
  },

  {
    title: "Industrial Equipment Manufacturing",
    text: "Automated safety testing, performance verification, lab test records, and paperless quality sign-offs.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85",
  },
];

export const industryStats = [
  { value: "200+", label: "Factory Deployments" },
  { value: "50K+", label: "Connected Machines" },
  { value: "99.8%", label: "Reliable Uptime" },
  { value: "24/7", label: "Live Factory View" },
];

export const useCases = [
  {
    icon: ClipboardCheck,
    title: "Automated Final Testing",
    text: "Run product checks automatically and lock faulty items before dispatch.",
  },
  {
    icon: QrCode,
    title: "Product Traceability",
    text: "Track components and finished units across every factory station.",
  },
  {
    icon: ShieldCheck,
    title: "Paperless Quality Checks",
    text: "Replace manual inspection registers with guided digital checklists.",
  },
  {
    icon: BarChart3,
    title: "Rejection Analysis",
    text: "See why defects happen most often and fix quality issues faster.",
  },
  {
    icon: Workflow,
    title: "Quality Lab Records",
    text: "Store reliability and lab test results cleanly under serial history.",
  },
  {
    icon: Siren,
    title: "Floor Displays & Alerts",
    text: "Highlight machine stops on TV boards and WhatsApp so teams respond fast.",
  },
  {
    icon: Gauge,
    title: "Machine Efficiency (OEE)",
    text: "Track running hours, speed, and output across lines and shifts.",
  },
  {
    icon: TimerReset,
    title: "Downtime Analysis",
    text: "Spot repeated stoppage causes and cut wasted production hours.",
  },
  {
    icon: QrCode,
    title: "Automatic Label Printing",
    text: "Print QR, barcode, MRP, and rating labels only after units pass all checks.",
    preview: "Check Passed → Print Label → Apply",
  },
  {
    icon: FileSpreadsheet,
    title: "Automated Daily Reports",
    text: "Send clean production and quality summaries daily with zero typing.",
  },
  {
    icon: RadioTower,
    title: "Live Production Data",
    text: "View machine counts, test values, and line progress as it happens.",
  },
  {
    icon: Factory,
    title: "Multi-Plant Visibility",
    text: "Check machine, line, and plant performance from one screen.",
  },
];

export const industryTestCoverage = [
  {
    icon: ShieldCheck,
    title: "Earth Contact Resistance",
    text: "Validate protective earth continuity and resistance for electrical safety.",
  },

  {
    icon: Zap,
    title: "High Voltage Withstand",
    text: "Verify insulation strength and electrical protection under high-voltage conditions.",
  },

  {
    icon: ClipboardCheck,
    title: "Insulation Resistance",
    text: "Measure insulation integrity and ensure safe electrical isolation.",
  },

  {
    icon: Gauge,
    title: "Leakage Current Test",
    text: "Measure electrical leakage and validate safe operating limits.",
  },

  {
    icon: Activity,
    title: "Low Voltage Test",
    text: "Validate product operation under controlled low-voltage conditions.",
  },

  {
    icon: BarChart3,
    title: "Performance Testing",
    text: "Evaluate operating parameters and performance against defined specifications.",
  },

  {
    icon: RadioTower,
    title: "Vibration Testing",
    text: "Monitor vibration levels to detect imbalance and abnormal operating conditions.",
  },

  {
    icon: Gauge,
    title: "RPM Testing",
    text: "Measure rotational speed and validate motor performance against defined limits.",
  },
];

// export const industryConnectedCapabilities = [
//   {
//     icon: FileSpreadsheet,
//     title: "Rating Plate Label Printing",
//     text: "Generate and print rating plate labels from verified production and test data.",
//   },

//   {
//     icon: QrCode,
//     title: "MRP & QR Label Printing",
//     text: "Generate and print MRP and QR labels as part of the production workflow.",
//   },

//   {
//     icon: Factory,
//     title: "Live ANDON Dashboards",
//     text: "Display live production, testing and quality data across the shop floor.",
//   },

//   {
//     icon: Workflow,
//     title: "Remote Dashboard Access",
//     text: "Access production and quality dashboards from authorized systems.",
//   },

//   {
//     icon: Siren,
//     title: "WhatsApp Alerts",
//     text: "Receive important production updates, faults and critical alerts instantly.",
//   },

//   {
//     icon: TimerReset,
//     title: "Hourly Production Trends",
//     text: "Track hourly output and monitor production performance trends.",
//   },

//   {
//     icon: BarChart3,
//     title: "Quality Rejection Analysis",
//     text: "Analyze rejection patterns and identify recurring quality issues.",
//   },

//   {
//     icon: ClipboardCheck,
//     title: "Long-Term Data Storage",
//     text: "Maintain production and testing records for long-term analysis and reporting.",
//   },
// ];
