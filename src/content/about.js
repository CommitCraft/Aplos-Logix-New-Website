import {
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  Gauge,
  Lightbulb,
  LockKeyhole,
  Network,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  Target,
  Eye,
  CheckCircle2,
  Award,
  Factory,
  BarChart3
} from "lucide-react";

import platformChart from "../assets/image/platform_chart.svg";
import modMachine from "../assets/image/mod_machine.webp";
import modOee from "../assets/image/mod_oee.webp";
import modQuality from "../assets/image/mod_quality.webp";
import modInventory from "../assets/image/mod_inventory.webp";

export const aboutHero = {
  eyebrow: "About Aplos Logix",
  title: "Practical Factory Automation.",
  highlight: "Built Simple.",
  description:
    "We help manufacturers automate product testing, monitor live factory production, replace manual paperwork, and track every unit from assembly to dispatch — without complicated tech setup.",
  image: platformChart,
  imageAlt: "Aplos Logix Connected Factory Overview",
};

export const heroProductsStrip = [
  {
    icon: Cpu,
    title: "Live Production Tracking",
    desc: "Monitor line output & orders live"
  },
  {
    icon: Gauge,
    title: "Downtime Reduction",
    desc: "Spot & fix machine delays fast"
  },
  {
    icon: Workflow,
    title: "DigiQA & Automated Testing",
    desc: "Paperless checks & SARAL test panels"
  },
  {
    icon: Database,
    title: "Product Traceability",
    desc: "Serial-number tracking & label printing"
  }
];

export const platformTabsData = [
  {
    id: "aplos-edge",
    name: "Machine Monitoring",
    icon: Cpu,
    title: "Connect existing machines automatically with zero disturbance to production",
    desc: "Our system connects cleanly to both modern assembly lines and older factory equipment. Collect live part counts, cycle speeds, test results, and floor alerts automatically so teams can focus on output.",
    image: modMachine,
    link: "/solutions"
  },
  {
    id: "oee-analytics",
    name: "Downtime & Efficiency",
    icon: Gauge,
    title: "See machine delays clearly and boost daily factory productivity",
    desc: "Track running hours, line speed, and good output across lines and shifts automatically — eliminating manual spreadsheets and repeated machine stoppages.",
    image: modOee,
    link: "/solutions#oee"
  },
  {
    id: "digi-qa",
    name: "DigiQA & Testing",
    icon: Workflow,
    title: "Automate product testing & replace paper quality sheets",
    desc: "Connect electrical safety testers, leak checks, and performance benches with guided digital quality checks so faulty products are caught automatically before packing.",
    image: modQuality,
    link: "/digiqa"
  },
  {
    id: "traceability",
    name: "Tracking & Labels",
    icon: Database,
    title: "Complete product history & automatic label printing",
    desc: "Link every inspection and test result to each product serial number, print QR/rating labels automatically after passing, and keep records synced with your ERP.",
    image: modInventory,
    link: "/solutions#label-printing"
  }
];

/* =========================================================
   WHO WE ARE
========================================================= */

export const aboutIntro = {
  eyebrow: "Who We Are",
  title: "Making Factory Automation",
  highlight: "Simple & Practical",
  paragraphs: [
    "At Aplos Logix Pvt. Ltd., we believe factory software and automation should work quietly and reliably in the background — without making daily operations complicated for your team.",
    "We build practical solutions including DigiQA, automated SARAL safety testing panels, live production monitoring, downtime tracking, energy monitoring, and complete product tracking.",
    "Our team combines industrial hardware knowledge with clean software so operators, supervisors, and plant heads always see the exact information they need."
  ],
  coreValues: {
    heading: "Our Core Principles",
    description: "Four practical commitments that guide every factory project we deliver.",
    items: [
      {
        icon: Lightbulb,
        title: "Practical Solutions",
        description: "Focused on solving real shop-floor problems — zero unnecessary features or jargon."
      },
      {
        icon: LockKeyhole,
        title: "Safe & Private Data",
        description: "Keep records securely inside your factory network or protected cloud with clear permissions."
      },
      {
        icon: Zap,
        title: "Instant Floor Visibility",
        description: "Live machine updates and instant WhatsApp alerts so teams respond fast."
      },
      {
        icon: Scale,
        title: "Grows With You",
        description: "Start with one machine or testing bench and expand easily across entire plants."
      }
    ]
  }
};

/* =========================================================
   MISSION & VISION SECTIONS
========================================================= */

export const missionSection = {
  eyebrow: "Our Mission",
  title: "Helping Factories Eliminate",
  highlight: "Paperwork & Blind Spots",
  description:
    "Our goal is to replace manual registers, hidden machine delays, and slow quality checking with simple digital tools that save time every single day.",
  points: [
    "Connect seamlessly with your existing factory machines and testers",
    "Automate product safety and performance checks before dispatch",
    "Send instant WhatsApp and TV board alerts when lines stop",
    "Track every product serial number from assembly to final dispatch",
    "Remove hours of daily manual Excel typing and report writing",
    "Help plant leaders make clear decisions backed by live facts"
  ]
};

export const visionSection = {
  eyebrow: "Our Vision",
  title: "Supporting 1,000+ Factories With",
  highlight: "Simple Smart Systems",
  description:
    "By 2030, Aplos Logix aims to be the most trusted partner for factories looking for reliable, easy-to-use automation and zero-defect quality systems."
};

/* =========================================================
   PHILOSOPHY
========================================================= */

export const philosophy = {
  quote:
    "We don't just write software — we build connected industrial ecosystems that make complex manufacturing operations beautifully simple and completely transparent.",
  author: "Aplos Logix Leadership Team"
};

/* =========================================================
   BUSINESS IMPACT STATS (Animated Counter Compatible)
========================================================= */

export const impactStats = [
  {
    numericEnd: 200,
    suffix: "+",
    label: "Factory Deployments",
    sublabel: "Across Manufacturing Plants"
  },
  {
    numericEnd: 50,
    suffix: "K+",
    label: "Connected Machines & Sensors",
    sublabel: "Works With Major Brands"
  },
  {
    numericEnd: 99.8,
    suffix: "%",
    label: "Reliable System Uptime",
    sublabel: "24/7 Live Monitoring"
  },
  {
    numericEnd: 35,
    suffix: "%",
    label: "Average Downtime Reduction",
    sublabel: "Reported Across Active Lines"
  }
];

/* =========================================================
   IIOT EXCELLENCE
========================================================= */

export const iiotExcellence = {
  eyebrow: "How We Work With You",
  title: "Simple Rollout from Day One to",
  highlight: "Daily Results",
  description:
    "We guide your team from reviewing existing machines and check sheets all the way to automated testing, live dashboards, and daily reports.",
  stages: [
    {
      icon: Database,
      number: "01",
      title: "Study & Connect",
      description: "We review your production lines, test benches, and reporting needs, then connect safely to your existing equipment.",
      items: ["Existing Machines", "Safety Test Panels", "Zero Line Disruption"]
    },
    {
      icon: BrainCircuit,
      number: "02",
      title: "Automate & Track",
      description: "Digital checklists, automated quality limits, energy tracking, and live downtime screens replace scattered paper logs.",
      items: ["Paperless Checks", "Downtime Reasons", "Serial Number Tracking"]
    },
    {
      icon: Rocket,
      number: "03",
      title: "Alert, Print & Support",
      description: "Supervisors get instant WhatsApp alerts, verified units print labels automatically, and our support team stays by your side.",
      items: ["WhatsApp Alerts", "Automatic Label Printing", "SAP / ERP Sync"]
    }
  ]
};

/* =========================================================
   VISION 2030
========================================================= */

export const vision2030 = {
  eyebrow: "Looking Ahead",
  title: "Helping Factories Move Toward",
  highlight: "Zero-Defect Manufacturing",
  description:
    "Our goal is clear: simple systems that catch defects early, reduce machine breakdowns, and cut wasted electricity across every plant.",
  statement:
    "By pairing practical hardware automation with clear, easy-to-use software, Aplos Logix helps manufacturers achieve reliable output and 100% tracked quality.",
  metrics: [
    { value: "100%", label: "Product Tracking" },
    { value: "24/7", label: "Live Factory View" },
    { value: "35%", label: "Less Downtime" }
  ]
};

/* =========================================================
   TECHNOLOGY EXCELLENCE (Kept as Customer-Focused Rollout Pillars)
========================================================= */

export const technologyExcellence = {
  eyebrow: "Why Our Systems Work",
  title: "Built for Dependable",
  highlight: "Shop-Floor Performance",
  description:
    "Practical engineering designed for real factory floors — simple for operators, clear for supervisors, and reliable around the clock.",
  items: [
    {
      icon: Cpu,
      title: "Works Even Offline",
      description: "Local factory stations continue testing and saving data smoothly even if internet drops."
    },
    {
      icon: Network,
      title: "Fits Existing Equipment",
      description: "Connects cleanly with your current machines, meters, scanners, and printers."
    },
    {
      icon: Cloud,
      title: "Local or Cloud Access",
      description: "Run privately inside your factory network or view multiple plants securely online."
    },
    {
      icon: Workflow,
      title: "Business System Ready",
      description: "Shares daily production and dispatch records smoothly with SAP, Tally, and ERPs."
    }
  ]
};

/* =========================================================
   FUTURE SECTION
========================================================= */

export const futureSection = {
  title: "Ready to Build Your Smart Connected Factory?",
  description:
    "Partner with Aplos Logix to boost your OEE, eliminate manual paperwork, and experience complete shop floor visibility."
};