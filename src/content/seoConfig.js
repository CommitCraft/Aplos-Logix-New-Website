export const defaultSEO = {
  siteName: "Aplos Logix",
  domain: "https://aploslogix.com",
  defaultTitle: "Aplos Logix | Factory Automation, Quality Testing & Live Production Monitoring",
  titleTemplate: "%s | Aplos Logix",
  defaultDescription:
    "Aplos Logix helps factories automate product testing, monitor live production, track products by serial number, cut machine downtime, and remove paper logs.",
  defaultKeywords: [
    "Factory Automation",
    "Live Production Monitoring",
    "DigiQA Software",
    "SARAL Automated Test Panel",
    "Quality Inspection System",
    "Product Traceability",
    "Machine Downtime Monitoring",
    "Energy Monitoring",
    "Automatic Label Printing",
    "Paperless Factory Reports",
    "Gurugram Industrial Automation"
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
    title: "Aplos Logix | Factory Automation, Quality Testing & Live Production Monitoring",
    description:
      "Automate quality testing with SARAL & DigiQA, track live machine output, cut unplanned downtime, monitor energy usage, and replace paper logs.",
    keywords:
      "Factory Automation, Live Production Monitoring, DigiQA, Automated Testing Panel, Machine Downtime Tracking, Energy Monitoring, Product Traceability, Automatic Label Printing",
    canonical: "https://aploslogix.com/",
    schemaType: "WebPage",
    extraGraph: [
      {
        "@type": "OfferCatalog",
        "@id": "https://aploslogix.com/#services",
        name: "Aplos Logix Factory Automation & Quality Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "DigiQA Paperless Quality & Traceability",
              url: "https://aploslogix.com/digiqa"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "SARAL Automated Safety & Performance Testing",
              url: "https://aploslogix.com/test-rig"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Machine Efficiency & Downtime Monitoring",
              url: "https://aploslogix.com/solutions#oee"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Factory Energy & Utility Monitoring",
              url: "https://aploslogix.com/solutions#ems"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Checklists, Floor Displays & Automatic Label Printing",
              url: "https://aploslogix.com/solutions#qms"
            }
          }
        ]
      }
    ]
  },

  "/about": {
    title: "About Us - Practical Factory Automation & Quality Systems | Aplos Logix",
    description:
      "Based in Gurugram, Aplos Logix helps manufacturers automate product testing, replace paper inspection logs, monitor live output, and track every product.",
    keywords:
      "About Aplos Logix, Factory Automation Gurugram, DigiQA Team, Manufacturing Digitization India",
    canonical: "https://aploslogix.com/about",
    schemaType: "AboutPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "About Us", item: "https://aploslogix.com/about" }
    ]
  },

  "/solutions": {
    title: "Factory Solutions - Live Production, Quality, Downtime & Energy | Aplos Logix",
    description:
      "Explore practical factory solutions: live production monitoring, downtime tracking, energy monitoring, paperless quality checklists, label printing & maintenance.",
    keywords:
      "Production Monitoring, Machine Downtime Tracking, Energy Monitoring, Digital Checklists, Automatic Label Printing, Maintenance Tracking, Floor Alert Displays",
    canonical: "https://aploslogix.com/solutions",
    schemaType: "Service",
    extraGraph: [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does Aplos Logix do for factories?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Aplos Logix connects with your factory machines, safety test panels, energy meters, and label printers to monitor output live, automate quality testing, track products by serial number, and eliminate manual paper logs."
            }
          },
          {
            "@type": "Question",
            name: "Why do manufacturers use Aplos Logix and DigiQA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Paper registers and manual checking hide delays and cause errors. Aplos Logix captures machine and test data automatically, catches defective items before packing, and sends automated daily reports."
            }
          },
          {
            "@type": "Question",
            name: "Can it connect to existing factory machines without stopping lines?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our team connects cleanly alongside both modern and older machines without interrupting active production, starting with one station or line and scaling as needed."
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
    title: "DigiQA - Paperless Quality, Testing & Product Tracking Software | Aplos Logix",
    description:
      "DigiQA replaces paper quality logs with digital station checks, serial-number product tracking, automatic QR label printing & instant reports.",
    keywords:
      "DigiQA, Digital Quality Checks, Serial Number Tracking, Component Traceability, Defect Tracking, Automatic Label Printing, Paperless Factory Quality",
    canonical: "https://aploslogix.com/digiqa",
    schemaType: "SoftwareApplication",
    jsonLdExtra: {
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Web, Plant Network",
      featureList: [
        "Product & Test Rules Setup",
        "Paperless Station Quality Records",
        "Serial Number Search & Component Tracking",
        "Floor TV Status Boards & WhatsApp Alerts",
        "Automatic QR, Rating Plate & MRP Label Printing",
        "Automated BIS, Excel & PDF Daily Reports"
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Customized Factory Deployment"
      }
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "DigiQA Software", item: "https://aploslogix.com/digiqa" }
    ]
  },

  "/test-rig": {
    title: "SARAL Automated Safety & Performance Testing Panel | Aplos Logix",
    description:
      "Automate electrical safety, load, RPM, and end-of-line quality checks with instant pass/fail locking, saved serial history & ready BIS PDF certificates.",
    keywords:
      "Automated Test Panel, SARAL Test Rig, Appliance Safety Testing, Electrical Quality Check, Earth Bond & High Voltage Test, End-of-Line Testing",
    canonical: "https://aploslogix.com/test-rig",
    schemaType: "Product",
    jsonLdExtra: {
      category: "Automated Factory Testing Hardware & Software",
      brand: {
        "@type": "Brand",
        name: "Aplos Logix"
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "High Voltage Check", value: "0 - 5000V AC/DC Automatic Protection" },
        { "@type": "PropertyValue", name: "Earth Continuity Check", value: "Up to 30A AC Precision Test" },
        { "@type": "PropertyValue", name: "Insulation Check", value: "500V / 1000V DC Verification" },
        { "@type": "PropertyValue", name: "Standards Ready", value: "IS 302-1, IEC 60335, IEC 60601-1" }
      ]
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "Automated Testing", item: "https://aploslogix.com/test-rig" }
    ]
  },

  "/industries": {
    title: "Industries Served - Appliances, EV Battery, Auto & Manufacturing | Aplos Logix",
    description:
      "Practical factory automation, automated safety testing, and serial tracking for appliances, EV battery manufacturing, automotive parts & assembly plants.",
    keywords:
      "Appliance Testing Automation, EV Battery Quality Tracking, Automotive Component Traceability, Factory Monitoring India",
    canonical: "https://aploslogix.com/industries",
    schemaType: "Service",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Industries", item: "https://aploslogix.com/industries" }
    ]
  },

  "/technology": {
    title: "How It Works - Reliable Factory Integration & Data Safety | Aplos Logix",
    description:
      "See how Aplos Logix connects with existing factory machines, keeps testing running offline during internet cuts, and protects plant records.",
    keywords:
      "How Factory Automation Works, Machine Connection, Offline Factory Reliability, Plant Network & Cloud Deployment, ERP Sync",
    canonical: "https://aploslogix.com/technology",
    schemaType: "WebPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "How It Works", item: "https://aploslogix.com/technology" }
    ]
  },

  "/case-studies": {
    title: "Customer Case Studies - Real Factory Solutions | Aplos Logix",
    description:
      "See how factories solved scattered test records, improved product tracking, printed error-free QR label batches, and removed manual daily reporting.",
    keywords:
      "Factory Case Studies, Quality Tracking Story, QR Label Printing Workflow, Paperless Inspection Case Study",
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
      "Contact Aplos Logix in Gurugram to book a live demo of DigiQA and automated test panels, schedule a factory study, or reach our support team.",
    keywords:
      "Contact Aplos Logix, Book Factory Demo, Gurugram Automation Office, Factory Visit Study, Support Team",
    canonical: "https://aploslogix.com/contact",
    schemaType: "ContactPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Contact", item: "https://aploslogix.com/contact" }
    ]
  }
};
