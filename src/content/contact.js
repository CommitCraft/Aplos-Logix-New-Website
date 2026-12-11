import { BarChart3, ClipboardCheck, Gauge, Headphones, Mail, MapPin, PanelTop, Phone, Workflow } from "lucide-react";
import { company } from "./site";
import contactBanner from "../assets/image/contect.svg";

export const contactHero = {
  title: "Let’s Improve Your Factory Operations Together",
  description: "Tell us what you want to solve — live production monitoring, automated safety testing, paperless quality checks, machine downtime reduction, energy tracking, or custom factory automation.",
  image: contactBanner,
};

export const contactCards = [
  {
    icon: MapPin,
    title: "Head Office",
    lines: [
      company.name,
      company.location,
    ],
  },
  {
    icon: MapPin,
    title: "Workshop",
    lines: [
      `${company.name}, Workshop Unit`,
      company.workshopLocation,
    ],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [
      ...company.phone,
      company.hours,
    ],
  },
  {
    icon: Mail,
    title: "Email",
    lines: [
      ...company.email,
    ],
  },
  {
    icon: Headphones,
    title: "Support",
    lines: [
      company.supportEmail,
      company.hours,
    ],
  },
];

export const helpCards = [
  { icon: ClipboardCheck, title: "Factory Visit & Study", text: "Review your current lines and identify clear ways to automate testing, tracking, and daily reports." },
  { icon: BarChart3, title: "Live DigiQA Demo", text: "See live dashboards, serial number search, label printing, and digital quality checks." },
  {
    icon: Workflow,
    title: "Paperless Quality & Energy",
    text: "Replace paper checklists and monitor electricity or utility usage across machines.",
  },
  { icon: Gauge, title: "Production & Downtime Tracking", text: "Track line output live, reduce machine delays, and improve daily productivity." },
  { icon: PanelTop, title: "Automated Testing Panel", text: "Discuss SARAL automated electrical safety and performance testing for your products." },
];

export const requirementOptions = [
  "Book a Live Demo",
  "Factory Visit & Requirement Study",
  "Support & Service Inquiry",
  "Live Production & Downtime Monitoring",
  "Automated Quality Testing Panel",
  "Paperless Quality & Product Tracking (DigiQA)",
  "Energy & Utility Monitoring",
  "Custom Factory Automation",
];
