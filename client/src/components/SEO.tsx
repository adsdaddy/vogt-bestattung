/**
 * VOGT Bestattungen – SEO Component
 * Injects per-page meta tags, canonical URL, OG tags, and JSON-LD structured data.
 * Usage: <SEO title="..." description="..." canonical="..." jsonLd={...} />
 */
import { Helmet } from "react-helmet-async";
import { COMPANY } from "../../../shared/company";

const SITE_URL = "https://www.vogtbestattung.de";
const OG_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/leonie-portrait-hq_c2dcb1d8.webp";

interface SEOProps {
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  jsonLd?: object | object[];
  noindex?: boolean;
  ogType?: string;
  ogImage?: string;
}

export default function SEO({ title, description, canonical, keywords, jsonLd, noindex, ogType, ogImage }: SEOProps) {
  const fullUrl = `${SITE_URL}${canonical}`;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const resolvedOgImage = ogImage ?? OG_IMAGE;
  const resolvedOgType = ogType ?? "website";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullUrl} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={resolvedOgType} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:site_name" content="VOGT Bestattungen" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

// ── Shared JSON-LD schemas ────────────────────────────────────────────────────

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FuneralHome",
  "name": COMPANY.name,
  "legalName": COMPANY.legalName,
  "description": "Bestattungsunternehmen und zertifizierte Trauerbegleitung in Dettingen unter Teck. Persönliche Begleitung durch Leonie Vogt — 24/7 erreichbar.",
  "url": SITE_URL,
  "telephone": COMPANY.phoneTel,
  "email": COMPANY.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": COMPANY.address,
    "addressLocality": COMPANY.city,
    "postalCode": COMPANY.postcode,
    "addressCountry": "DE",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 48.6167,
    "longitude": 9.3833,
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Monday",
      "opens": "10:00",
      "closes": "11:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Thursday",
      "opens": "16:00",
      "closes": "17:30",
    },
  ],
  "image": OG_IMAGE,
  "priceRange": "€€",
  "areaServed": [
    "Dettingen unter Teck", "Kirchheim unter Teck", "Weilheim an der Teck",
    "Bissingen an der Teck", "Lenningen", "Owen", "Holzmaden",
  ],
  "founder": {
    "@type": "Person",
    "name": "Leonie Vogt",
    "jobTitle": "Bestatterin & zertifizierte Trauerbegleiterin",
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Bestattungsleistungen",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Erdbestattung" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Feuerbestattung" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Baumbestattung (FriedWald®)" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Seebestattung" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bestattungsvorsorge" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Trauerbegleitung für Kinder & Erwachsene" } },
    ],
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "VOGT Bestattungen",
  "url": SITE_URL,
  "potentialAction": {
    "@type": "SearchAction",
    "target": `${SITE_URL}/faq?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": `${SITE_URL}${item.url}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };
}

export function serviceSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": description,
    "url": `${SITE_URL}${url}`,
    "provider": {
      "@type": "FuneralHome",
      "name": COMPANY.name,
      "url": SITE_URL,
    },
    "areaServed": {
      "@type": "Place",
      "name": "Kirchheim unter Teck und Umgebung",
    },
  };
}
