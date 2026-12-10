export const defaultSEO = {
  siteName: "Aplos Logix",
  domain: "https://aploslogix.com",
  defaultTitle: "Aplos Logix | Industrial Quality & IIoT Smart Manufacturing Solutions",
  titleTemplate: "%s | Aplos Logix",
  defaultDescription:
    "Aplos Logix provides Industry 4.0, IIoT, DigiQA digital quality assurance, EMS, QMS, OEE, ANDON visual alerts, automatic label printing, traceability, and automated end-of-line test rig solutions.",
  defaultKeywords: [
    "Industrial Quality Control",
    "IIoT Smart Manufacturing",
    "DigiQA Software",
    "Automated Test Rigs",
    "End-of-Line Test Panel",
    "Traceability System",
    "ANDON Display",
    "OEE Tracking",
    "Energy Management System EMS",
    "Quality Management System QMS",
    "Automatic Label Printing",
    "Industry 4.0 India",
    "Gurugram Manufacturing Automation"
  ].join(", "),
  ogImage: "https://aploslogix.com/og-image.png",
  twitterHandle: "@aploslogix",
  company: {
    name: "Aplos Logix Pvt. Ltd.",
    url: "https://aploslogix.com",
    logo: "https://aploslogix.com/logo.png",
    telephone: "+91 84480 55732",
    email: "info@aploslogix.com",
    salesEmail: "sales@aploslogix.com",
    sameAs: [
      "https://www.linkedin.com/company/aplos-logix"
    ],
    address: {
      streetAddress: "D-1207, 12th Floor, The Light House Vatika Town Square, Sector-82",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122004",
      addressCountry: "IN"
    }
  }
};

export const notFoundSEO = {
  title: "404 - Page Not Found | Aplos Logix",
  description: "The page you are looking for does not exist or has moved on Aplos Logix.",
  robots: "noindex, nofollow",
  schemaType: "WebPage"
};

export const routesSEO = {
  "/": {
    title: "Aplos Logix | Industrial Quality & IIoT Smart Manufacturing Solutions",
    description:
      "Transform manufacturing operations with Aplos Logix. Leading provider of IIoT Smart Test Rigs, DigiQA digital quality, EMS, QMS, OEE analytics, ANDON dashboards, automatic label printing, and factory traceability.",
    keywords:
      "IIoT Manufacturing, DigiQA Software, End-of-Line Test Rigs, OEE Dashboard, EMS Energy Monitoring, QMS Suite, ANDON Systems, Automatic Label Printing, Traceability Systems, Industry 4.0 India",
    canonical: "https://aploslogix.com/",
    schemaType: "WebPage",
    extraGraph: [
      {
        "@type": "OfferCatalog",
        "@id": "https://aploslogix.com/#services",
        name: "Aplos Logix IIoT & Manufacturing Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "DigiQA Digital Quality & Traceability",
              url: "https://aploslogix.com/digiqa"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "IIoT Smart Test Rig & End-of-Line Test Automation",
              url: "https://aploslogix.com/test-rig"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "OEE & Downtime Intelligence",
              url: "https://aploslogix.com/solutions#oee"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Energy Management System (EMS) & Utilities Telemetry",
              url: "https://aploslogix.com/solutions#ems"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "QMS Suite, ANDON Dashboards & Automatic Label Printing",
              url: "https://aploslogix.com/solutions#qms"
            }
          }
        ]
      }
    ]
  },

  "/about": {
    title: "About Us - Industrial Automation & IIoT Pioneers | Aplos Logix",
    description:
      "Learn about Aplos Logix Pvt. Ltd. Founded by manufacturing experts in Gurugram to engineer zero-defect quality systems, end-of-line test rigs, and Industry 4.0 software solutions.",
    keywords:
      "Aplos Logix About, Industrial Engineering Team, Manufacturing Excellence India, IIoT Pioneers Gurugram, Factory Digitization Experts",
    canonical: "https://aploslogix.com/about",
    schemaType: "AboutPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "About Us", item: "https://aploslogix.com/about" }
    ]
  },

  "/solutions": {
    title: "IIoT, MES, OEE, EMS, QMS & ANDON Solutions | Aplos Logix",
    description:
      "Explore comprehensive IIoT solutions: OEE & Downtime Intelligence, Energy Telemetry (EMS), Quality Management (QMS), ANDON TV Dashboards, Automatic Label Printing, CMMS Maintenance, and Test Automation.",
    keywords:
      "OEE Software, Energy Monitoring System EMS, Quality Management QMS, ANDON Systems, Automatic Label Printing, CMMS Preventive Maintenance, Shop Floor Visibility, Manufacturing Telemetry",
    canonical: "https://aploslogix.com/solutions",
    schemaType: "Service",
    extraGraph: [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the Aplos Logix IIoT Platform?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Aplos Logix is an enterprise Industrial IoT and MES platform bridging shop floor PLCs, sensors, barcode scanners, and test rigs with edge and cloud analytics for OEE, EMS, QMS, ANDON, and serial traceability."
            }
          },
          {
            "@type": "Question",
            name: "Why do modern manufacturers need IIoT and DigiQA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Manual logbooks and isolated machines cause hidden downtime and defects. Aplos Logix automates data capture, cuts unplanned downtime, enforces digital quality gates, and provides 100% component genealogy."
            }
          },
          {
            "@type": "Question",
            name: "How quickly can Aplos Logix be deployed on an existing shop floor?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our non-intrusive edge gateways and pre-built PLC/protocol adapters enable rapid deployment without stopping production, going live with dashboards and alerts in under 48 hours after site audit."
            }
          }
        ]
      }
    ],
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" }
    ]
  },

  "/digiqa": {
    title: "DigiQA - Digital Quality Assurance & Traceability Software | Aplos Logix",
    description:
      "DigiQA is an enterprise digital quality inspection suite providing 100% component genealogy, barcode scanning, Poka-Yoke validation, automatic label printing, ANDON alerts, and defect tracking.",
    keywords:
      "DigiQA, Digital Quality Inspection, Serial Number Traceability, Poka-Yoke Software, Component Genealogy, Defect Tracking, Automatic Label Printing, Industry 4.0 QMS",
    canonical: "https://aploslogix.com/digiqa",
    schemaType: "SoftwareApplication",
    jsonLdExtra: {
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Linux, Web, Embedded",
      featureList: [
        "Model Master & Revision Control",
        "Digital Station Log Book",
        "Serial Number Search & Parent-Child Traceability",
        "Live ANDON Dashboard & WhatsApp Alerts",
        "Automatic QR, Rating Plate & MRP Label Printing",
        "Automated BIS, Excel & PDF Daily Reports"
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Customized Enterprise License"
      }
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "DigiQA Software", item: "https://aploslogix.com/digiqa" }
    ]
  },

  "/test-rig": {
    title: "IIoT Smart Test Rig - Automated End-of-Line Quality Testing | Aplos Logix",
    description:
      "High-voltage withstand, earth bond, insulation resistance, leakage current, RPM, vibration FFT, and full-load automated test benches engineered for BIS compliance and zero-defect production.",
    keywords:
      "End of Line Test Rig, HV Safety Bench, Automated Electrical Testing, High Voltage Withstand Bench, Earth Contact Resistance, Leakage Current Test, Appliance Safety Testing, Battery Pack Tester",
    canonical: "https://aploslogix.com/test-rig",
    schemaType: "Product",
    jsonLdExtra: {
      category: "Industrial Automation Hardware & Software",
      brand: {
        "@type": "Brand",
        name: "Aplos Logix"
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "HV Withstand", value: "0 - 5000V AC/DC, <0.1ms Trip" },
        { "@type": "PropertyValue", name: "Earth Contact Resistance", value: "0.001 - 0.500 Ω up to 30A AC" },
        { "@type": "PropertyValue", name: "Insulation Resistance", value: "500V / 1000V DC up to 10 GΩ" },
        { "@type": "PropertyValue", name: "Compliance Standards", value: "IS 302-1, IEC 60335, IEC 60601-1, ISO 10816-3" }
      ]
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "IIoT Smart Test Rig", item: "https://aploslogix.com/test-rig" }
    ]
  },

  "/industries": {
    title: "Industries Served - Appliances, EV, Automotive & Manufacturing | Aplos Logix",
    description:
      "Specialized IIoT, DigiQA, and test automation solutions tailored for White Goods & Appliances, EV Battery Production, Automotive Component Tier 1/2 suppliers, and Discrete Manufacturing.",
    keywords:
      "White Goods QA, EV Battery Testing, Automotive Component Quality, Manufacturing Automation India, IATF 16949 Compliance Software",
    canonical: "https://aploslogix.com/industries",
    schemaType: "Service",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Industries", item: "https://aploslogix.com/industries" }
    ]
  },

  "/technology": {
    title: "Technology Stack & Architecture - Edge Computing & PLC Connectivity | Aplos Logix",
    description:
      "Discover Aplos Logix IIoT architecture. Seamless multi-brand PLC connectivity (Siemens, Allen Bradley, Mitsubishi, Omron), OPC-UA, Modbus, MQTT protocols, edge computing, and hybrid/on-premise deployment.",
    keywords:
      "PLC Connectivity, OPC-UA, Modbus TCP, MQTT Industrial, Edge Gateway, SCADA IIoT Integration, Siemens PLC Collector, Store and Forward",
    canonical: "https://aploslogix.com/technology",
    schemaType: "TechArticle",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Technology", item: "https://aploslogix.com/technology" }
    ]
  },

  "/case-studies": {
    title: "Customer Case Studies & ROI Success Stories | Aplos Logix",
    description:
      "See how leading manufacturers improved quality, achieved 100% traceability, automated XML batch QR printing, reduced warranty claims, and boosted OEE using Aplos Logix solutions.",
    keywords:
      "Manufacturing Case Studies, OEE Success Story, Zero Defect ROI, Traceability Case Study, QR Batch Label Printing, Aplos Logix Proof Points",
    canonical: "https://aploslogix.com/case-studies",
    schemaType: "CollectionPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Case Studies", item: "https://aploslogix.com/case-studies" }
    ]
  },

  "/contact": {
    title: "Contact Us & Book a Live Factory Demo | Aplos Logix",
    description:
      "Get in touch with Aplos Logix engineering experts in Gurugram. Request a live DigiQA/IIoT demo, schedule an on-site factory assessment, or contact technical support.",
    keywords:
      "Contact Aplos Logix, Book IIoT Demo, Gurugram Automation Office, Factory Audit Request, Quality Engineering Support",
    canonical: "https://aploslogix.com/contact",
    schemaType: "ContactPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Contact", item: "https://aploslogix.com/contact" }
    ]
  }
};
