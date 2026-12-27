export const defaultSEO = {
  siteName: "Aplos Logix",
  domain: "https://aploslogix.com",
  defaultTitle: "Aplos Logix | Home Appliance Testing, Quality Control & Factory Automation",
  titleTemplate: "%s | Aplos Logix",
  defaultDescription:
    "Automate home appliance safety & end-of-line testing with SARAL test panels and DigiQA. Monitor washing machine, refrigerator, AC, cooler, fan, and kitchen appliance lines with serial traceability and automatic label printing.",
  defaultKeywords: [
    "Home Appliance Testing",
    "Home Appliance Quality Control",
    "White Goods Factory Automation",
    "End of Line Appliance Testing",
    "SARAL Automated Test Panel",
    "Washing Machine Safety Testing",
    "Refrigerator Air Conditioner Fan Testing",
    "BIS IS 302-1 IEC 60335 Testing",
    "Appliance Serial Traceability",
    "DigiQA Software",
    "Automatic Rating Plate Label Printing",
    "Factory Automation India",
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
    knowsAbout: [
      "Home Appliance End-of-Line Testing",
      "White Goods Factory Automation",
      "Electrical Safety Testing IS 302-1 IEC 60335",
      "Washing Machine, Refrigerator, AC, Cooler & Fan Testing Rigs",
      "Appliance Serial Number Traceability",
      "DigiQA Paperless Quality Management",
      "Automatic Rating Plate & QR Label Printing",
      "Live Production & Machine Downtime Monitoring"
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
    title: "Aplos Logix | Home Appliance Testing, Quality Control & Factory Automation",
    description:
      "Automate home appliance safety & performance testing with SARAL & DigiQA. Track washing machines, refrigerators, ACs, coolers, fans & kitchen appliances by serial number, monitor live production & cut downtime.",
    keywords:
      "Home Appliance Testing, Home Appliance Quality Automation, White Goods EOL Testing, SARAL Automated Test Panel, Washing Machine Testing Panel, Refrigerator AC Fan Testing Rig, Appliance Serial Traceability, DigiQA Software, Rating Plate Label Printing, BIS IS 302-1 Testing India",
    canonical: "https://aploslogix.com/",
    schemaType: "WebPage",
    extraGraph: [
      {
        "@type": "OfferCatalog",
        "@id": "https://aploslogix.com/#services",
        name: "Home Appliance Testing & Factory Automation Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Home Appliance Safety & End-of-Line Testing (SARAL Panel)",
              description: "Automated earth continuity, high-voltage withstand, insulation resistance, leakage current, wattage, and RPM testing for washing machines, refrigerators, ACs, air coolers, fans, and kitchen appliances.",
              url: "https://aploslogix.com/test-rig"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "DigiQA Home Appliance Quality & Serial Traceability",
              description: "Paperless assembly-line quality checklists, serial-number traceability, defect locking, and automatic QR/rating-plate label printing.",
              url: "https://aploslogix.com/digiqa"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Live Appliance Line Production & Downtime Monitoring",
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
              name: "Automatic QR, MRP & Rating-Plate Label Printing",
              url: "https://aploslogix.com/solutions#label-printing"
            }
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://aploslogix.com/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which home appliances can be tested with the SARAL automated test panel?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SARAL test panels automate electrical safety and performance checks (Earth Continuity, High Voltage, Insulation Resistance, Leakage Current, Low-Voltage Start, Wattage, and RPM) for washing machines, refrigerators, air conditioners, air coolers, ceiling fans, kitchen chimneys, mixer grinders, irons, vacuum cleaners, and water heaters per IS 302-1 and IEC 60335."
            }
          },
          {
            "@type": "Question",
            name: "How does automatic rating-plate and QR label printing stop faulty home appliances from shipping?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "DigiQA and SARAL lock the barcode and label printer to real-time test results. Only units that pass every required safety and performance check receive their rating-plate, MRP, or QR label automatically — preventing duplicate or unverified dispatch."
            }
          },
          {
            "@type": "Question",
            name: "Can Aplos Logix work with our older machines and existing factory equipment?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our setup connects smoothly to both modern automated lines and older factory machines, energy meters, and test stations without replacing the equipment you already use."
            }
          },
          {
            "@type": "Question",
            name: "What happens on the shop floor if our factory internet stops working?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Testing, quality checks, label printing, and machine data collection keep running inside your factory automatically. As soon as your connection returns, everything syncs cleanly."
            }
          },
          {
            "@type": "Question",
            name: "Can we keep everything inside our factory network instead of the cloud?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can run the system inside your factory network for internal IT control, use secure cloud access to monitor multiple plants from anywhere, or combine both."
            }
          },
          {
            "@type": "Question",
            name: "Does it connect with safety test panels, barcode scanners, and label printers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. DigiQA and our SARAL test panels work directly with electrical safety testers, barcode/QR scanners, and industrial label printers so only PASS-verified products get labelled."
            }
          },
          {
            "@type": "Question",
            name: "How can we get started or see a live demo for our plant?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Click Book a Live Demo or Request Factory Study to share what you manufacture and what challenges you want to solve. Our team will walk you through a tailored demo."
            }
          }
        ]
      }
    ]
  },

  "/about": {
    title: "About Aplos Logix - Home Appliance Testing & Factory Automation | Gurugram",
    description:
      "Based in Gurugram, Aplos Logix helps home appliance and discrete manufacturers automate end-of-line safety testing, replace paper inspection logs, monitor live production, and track every serial number.",
    keywords:
      "About Aplos Logix, Home Appliance Automation Gurugram, White Goods Testing Partner India, DigiQA Team, Manufacturing Digitization India",
    canonical: "https://aploslogix.com/about",
    schemaType: "AboutPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "About Us", item: "https://aploslogix.com/about" }
    ]
  },

  "/solutions": {
    title: "Home Appliance & Factory Solutions - Production, Quality, OEE & Labels | Aplos Logix",
    description:
      "Explore practical automation for home appliance and discrete plants: live production monitoring, automated safety testing, downtime tracking, energy monitoring, digital quality checks & automatic label printing.",
    keywords:
      "Home Appliance Line Monitoring, Production Monitoring, Machine Downtime Tracking, Energy Monitoring, Digital Quality Checklists, Automatic Rating Plate Label Printing, Floor Alert Displays",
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
    title: "DigiQA - Home Appliance Quality Control, Traceability & Label Software | Aplos Logix",
    description:
      "DigiQA replaces paper quality logs on home appliance and assembly lines with digital station checks, serial-number traceability, automatic rating-plate & QR label printing, and BIS PDF reports.",
    keywords:
      "DigiQA, Home Appliance Quality Software, Appliance Serial Number Traceability, White Goods Digital Quality Checks, Automatic Rating Plate Label Printing, BIS Audit Reports, Paperless Factory Quality",
    canonical: "https://aploslogix.com/digiqa",
    schemaType: "SoftwareApplication",
    jsonLdExtra: {
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Web, Plant Network",
      featureList: [
        "Home Appliance Model & Test Rules Setup",
        "Paperless Assembly Station Quality Records",
        "Serial Number Search & Component Traceability",
        "Floor TV Status Boards & WhatsApp Alerts",
        "Automatic QR, Rating Plate & MRP Label Printing",
        "Automated BIS, Excel & PDF Daily Reports"
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Customized Home Appliance & Factory Deployment"
      }
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "DigiQA Software", item: "https://aploslogix.com/digiqa" }
    ]
  },

  "/test-rig": {
    title: "SARAL Home Appliance Automated Safety & EOL Testing Panel | Aplos Logix",
    description:
      "Automate electrical safety & performance testing for home appliances — washing machines, refrigerators, ACs, air coolers, ceiling fans, chimneys, irons & water heaters. Earth, HV, IR, leakage, wattage & RPM checks per IS 302-1 / IEC 60335.",
    keywords:
      "Home Appliance Testing Panel, White Goods End of Line Test Rig, SARAL Test Panel, Washing Machine Testing Machine, Refrigerator AC EOL Tester, Ceiling Fan & Mixer Grinder Test Rig, Earth Continuity & High Voltage Test, IS 302-1 IEC 60335 Testing India",
    canonical: "https://aploslogix.com/test-rig",
    schemaType: "Product",
    jsonLdExtra: {
      category: "Home Appliance End-of-Line Automated Testing Panel",
      brand: {
        "@type": "Brand",
        name: "Aplos Logix"
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Appliances Supported", value: "Washing Machines, Refrigerators, Air Conditioners, Air Coolers, Ceiling Fans, Chimneys, Mixer Grinders, Irons, Water Heaters" },
        { "@type": "PropertyValue", name: "High Voltage Check", value: "0 - 5000V AC/DC Automatic Protection" },
        { "@type": "PropertyValue", name: "Earth Continuity Check", value: "Up to 30A AC Precision Test" },
        { "@type": "PropertyValue", name: "Insulation Check", value: "500V / 1000V DC Verification" },
        { "@type": "PropertyValue", name: "Performance & Load Tests", value: "Wattage, Current, Power Factor, Low-Voltage Start, Vibration & RPM" },
        { "@type": "PropertyValue", name: "Standards Ready", value: "IS 302-1, IEC 60335, IEC 60601-1" }
      ]
    },
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Solutions", item: "https://aploslogix.com/solutions" },
      { name: "Home Appliance Automated Testing", item: "https://aploslogix.com/test-rig" }
    ]
  },

  "/industries": {
    title: "Home Appliances, White Goods, EV Battery & Factory Automation | Aplos Logix",
    description:
      "Automated end-of-line safety testing, serial tracking, and live factory monitoring for home appliances (washing machines, refrigerators, ACs, coolers, fans), EV batteries, and automotive components.",
    keywords:
      "Home Appliance Testing Automation, White Goods Quality Control India, Washing Machine Refrigerator AC Line Automation, EV Battery Quality Tracking, Automotive Component Traceability",
    canonical: "https://aploslogix.com/industries",
    schemaType: "Service",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Industries", item: "https://aploslogix.com/industries" }
    ]
  },

  "/technology": {
    title: "How It Works - Appliance Line Integration & Offline Reliability | Aplos Logix",
    description:
      "See how Aplos Logix connects with existing assembly machines, home appliance test rigs, barcode scanners & label printers — and keeps production running offline during internet cuts.",
    keywords:
      "How Factory Automation Works, Home Appliance Test Rig Integration, Offline Factory Reliability, Plant Network & Cloud Deployment, ERP Sync",
    canonical: "https://aploslogix.com/technology",
    schemaType: "WebPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "How It Works", item: "https://aploslogix.com/technology" }
    ]
  },

  "/case-studies": {
    title: "White Goods & Manufacturing Case Studies - Real Factory Results | Aplos Logix",
    description:
      "See how white goods, home appliance, and component factories automated safety testing, solved serial tracking, printed error-free QR label batches, and removed manual daily reporting.",
    keywords:
      "White Goods Case Study, Home Appliance Quality Automation Story, QR Label Printing Workflow, Paperless Inspection Case Study India",
    canonical: "https://aploslogix.com/case-studies",
    schemaType: "CollectionPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Case Studies", item: "https://aploslogix.com/case-studies" }
    ]
  },

  "/contact": {
    title: "Book a Home Appliance Testing & Factory Automation Demo | Aplos Logix",
    description:
      "Contact Aplos Logix in Gurugram to book a live demo of SARAL home appliance test panels and DigiQA software, schedule a factory study, or reach our engineering team.",
    keywords:
      "Book Home Appliance Test Rig Demo, Contact Aplos Logix, Gurugram Automation Office, White Goods Factory Visit Study",
    canonical: "https://aploslogix.com/contact",
    schemaType: "ContactPage",
    breadcrumb: [
      { name: "Home", item: "https://aploslogix.com/" },
      { name: "Contact", item: "https://aploslogix.com/contact" }
    ]
  }
};
