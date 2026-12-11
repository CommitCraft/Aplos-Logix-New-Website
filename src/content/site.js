export const navigation = [
  { label: "Home", to: "/" },
  {
    label: "Solutions",
    to: "/solutions",
    children: [
      { label: "Automated Quality Testing", to: "/test-rig", desc: "SARAL test panel & automatic safety inspection" },
      { label: "DigiQA Quality & Tracking", to: "/digiqa", desc: "Paperless checks, serial tracking & reports" },
      { label: "Production & Downtime Monitoring", to: "/solutions#oee", desc: "Live machine output, efficiency & delay reasons" },
      { label: "Energy & Utility Monitoring", to: "/solutions#ems", desc: "Track electricity, water & gas usage live" },
      { label: "Digital Checklists & Quality", to: "/solutions#qms", desc: "Paperless inspections & audit-ready reports" },
      { label: "Floor Displays & Alerts", to: "/solutions#andon", desc: "Factory TV status boards & WhatsApp alerts" },
      { label: "Automatic Label Printing", to: "/solutions#label-printing", desc: "Print QR, barcode & rating labels automatically" },
      { label: "Machine Maintenance Tracking", to: "/solutions#maintenance", desc: "Planned servicing & quick breakdown alerts" },
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    children: [
      { label: "White Goods & Appliances", to: "/industries", desc: "Appliance safety testing & serial tracking" },
      { label: "EV & Battery Manufacturing", to: "/industries", desc: "Battery pack tracking & quality checks" },
      { label: "Automotive Components", to: "/industries", desc: "Part-by-part records & inspection logs" },
      { label: "General Manufacturing", to: "/industries", desc: "Machine monitoring & daily reports" },
    ],
  },
  { label: "How It Works", to: "/technology" },
  { label: "Case Studies", to: "/case-studies" },
  {
    label: "Company",
    to: "/about",
    children: [
      { label: "About Us", to: "/about", desc: "Our story & factory automation expertise" },
      { label: "Contact & Support", to: "/contact?type=support", desc: "Talk to our team or request support" },
    ],
  },
];

export const footerColumns = [
  {
    title: "Our Solutions",
    links: [
      { label: "Automated Quality Testing", to: "/test-rig" },
      { label: "DigiQA Quality & Tracking", to: "/digiqa" },
      { label: "Production & Downtime Monitoring", to: "/solutions#oee" },
      { label: "Energy & Utility Monitoring", to: "/solutions#ems" },
      { label: "Digital Checklists & Quality", to: "/solutions#qms" },
      { label: "Floor Displays & Alerts", to: "/solutions#andon" },
      { label: "Automatic Label Printing", to: "/solutions#label-printing" },
      { label: "Machine Maintenance Tracking", to: "/solutions#maintenance" },
    ],
  },
  {
    title: "Industries Served",
    links: [
      { label: "White Goods & Appliances", to: "/industries" },
      { label: "EV & Battery Production", to: "/industries" },
      { label: "Automotive Components", to: "/industries" },
      { label: "General Manufacturing", to: "/industries" },
      { label: "How Our System Connects", to: "/technology" },
    ],
  },
  {
    title: "Company & Proof",
    links: [
      { label: "About Aplos Logix", to: "/about" },
      { label: "Customer Case Studies", to: "/case-studies" },
      { label: "How It Works", to: "/technology" },
      { label: "Factory Visit & Study", to: "/contact?type=assessment" },
    ],
  },
  {
    title: "Get Started",
    links: [
      { label: "Book a Live Demo", to: "/contact?type=demo" },
      { label: "Request Factory Study", to: "/contact?type=assessment" },
      { label: "Contact Support Team", to: "/contact?type=support" },
    ],
  },
];

export const company = {
  name: "Aplos Logix Pvt. Ltd.",

  location:
    "D-1207, 12th Floor, The Light House Vatika Town Square, Sector-82, Gurugram, Haryana - 122004, India",

  workshopLocation:
    "Khewat No. 747/786, M. No. 31, Kila No. 22/1/1, Near Police Chowki, Vill. Hayatpur, Sec-93, Gurugram, Haryana - 122505, India",

  phone: [
    "+91 84480 55732",
    "+91 93500 74731",
    "+91 98884 67884",
  ],

  email: [
    "info@aploslogix.com",
    "sales@aploslogix.com",
  ],

  supportEmail: "support@aploslogix.com",

  hours: "Mon–Sat, 9:00 AM – 6:00 PM",
};
