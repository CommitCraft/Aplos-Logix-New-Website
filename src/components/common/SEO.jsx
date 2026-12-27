import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { defaultSEO, notFoundSEO, routesSEO } from "../../content/seoConfig";

export default function SEO({ title, description, keywords, canonical, robots, schemaType, jsonLdExtra }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const isKnownRoute = Object.prototype.hasOwnProperty.call(routesSEO, currentPath);
  const pageMeta = isKnownRoute ? routesSEO[currentPath] : notFoundSEO;

  const seoTitle = title || pageMeta.title || defaultSEO.defaultTitle;
  const seoDescription = description || pageMeta.description || defaultSEO.defaultDescription;
  const seoKeywords = keywords || pageMeta.keywords || defaultSEO.defaultKeywords;
  const seoCanonical = canonical || pageMeta.canonical || `${defaultSEO.domain}${currentPath}`;
  const seoRobots =
    robots ||
    pageMeta.robots ||
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const seoSchemaType = schemaType || pageMeta.schemaType || "WebPage";

  useEffect(() => {
    document.title = seoTitle;

    const setMetaTag = (attrName, attrVal, contentVal) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute("content", contentVal);
    };

    const setLinkTag = (relVal, hrefVal) => {
      let element = document.querySelector(`link[rel="${relVal}"]`);
      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", relVal);
        document.head.appendChild(element);
      }
      element.setAttribute("href", hrefVal);
    };

    setMetaTag("name", "title", seoTitle);
    setMetaTag("name", "description", seoDescription);
    setMetaTag("name", "keywords", seoKeywords);
    setMetaTag("name", "robots", seoRobots);
    setMetaTag("name", "author", defaultSEO.company.name);

    setMetaTag("property", "og:title", seoTitle);
    setMetaTag("property", "og:description", seoDescription);
    setMetaTag("property", "og:url", seoCanonical);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", defaultSEO.siteName);
    setMetaTag("property", "og:image", defaultSEO.ogImage);
    setMetaTag("property", "og:image:alt", `${seoTitle} — Aplos Logix`);
    setMetaTag("property", "og:locale", "en_IN");

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:site", defaultSEO.twitterHandle);
    setMetaTag("name", "twitter:title", seoTitle);
    setMetaTag("name", "twitter:description", seoDescription);
    setMetaTag("name", "twitter:image", defaultSEO.ogImage);
    setMetaTag("name", "twitter:image:alt", `${seoTitle} — Aplos Logix`);

    setLinkTag("canonical", seoCanonical);

    const jsonLdId = "aplos-seo-jsonld";
    let scriptElement = document.getElementById(jsonLdId);
    if (!scriptElement) {
      scriptElement = document.createElement("script");
      scriptElement.id = jsonLdId;
      scriptElement.type = "application/ld+json";
      document.head.appendChild(scriptElement);
    }

    const schemaGraph = [
      {
        "@type": "Organization",
        "@id": `${defaultSEO.domain}/#organization`,
        name: defaultSEO.company.name,
        url: defaultSEO.domain,
        logo: {
          "@type": "ImageObject",
          url: defaultSEO.company.logo,
          width: 512,
          height: 512
        },
        sameAs: defaultSEO.company.sameAs,
        knowsAbout: defaultSEO.company.knowsAbout,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: defaultSEO.company.telephone,
            contactType: "sales & support",
            email: defaultSEO.company.salesEmail,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"]
          }
        ],
        address: {
          "@type": "PostalAddress",
          ...defaultSEO.company.address
        }
      },
      {
        "@type": "WebSite",
        "@id": `${defaultSEO.domain}/#website`,
        url: defaultSEO.domain,
        name: defaultSEO.siteName,
        publisher: {
          "@id": `${defaultSEO.domain}/#organization`
        }
      },
      {
        "@type": seoSchemaType,
        "@id": `${seoCanonical}#primary`,
        url: seoCanonical,
        name: seoTitle,
        description: seoDescription,
        isPartOf: {
          "@id": `${defaultSEO.domain}/#website`
        },
        about: {
          "@id": `${defaultSEO.domain}/#organization`
        },
        ...(pageMeta.jsonLdExtra || jsonLdExtra || {})
      }
    ];

    if (pageMeta.breadcrumb) {
      schemaGraph.push({
        "@type": "BreadcrumbList",
        itemListElement: pageMeta.breadcrumb.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.item
        }))
      });
    }

    if (Array.isArray(pageMeta.extraGraph)) {
      schemaGraph.push(...pageMeta.extraGraph);
    }

    scriptElement.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": schemaGraph
    });
  }, [currentPath, seoTitle, seoDescription, seoKeywords, seoCanonical, seoRobots, seoSchemaType, jsonLdExtra, pageMeta]);

  return null;
}
