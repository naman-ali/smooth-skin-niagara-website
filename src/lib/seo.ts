import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";
import { LASER_AREA_GROUPS } from "@/lib/laser-pricing";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://smoothskinniagara.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Smooth Skin Niagara";

export const OG_IMAGE_PATH = "/assets/smooth-skin-niagara-logo.png";

export const BUSINESS_ID = `${SITE_URL}/#business`;

// Laser session prices are published on the site — range is derived from the
// pricing table so schema stays in sync when prices change.
const laserPrices = LASER_AREA_GROUPS.flatMap((g) =>
  g.areas.map((a) => a.price),
);
const LASER_PRICE_RANGE = {
  low: Math.min(...laserPrices),
  high: Math.max(...laserPrices),
};

export const BUSINESS = {
  name: SITE_NAME,
  description:
    "Beauty studio in Niagara Falls, Ontario specializing in laser hair removal, eDermaStamp microneedling, Celluma LED light therapy, OxyGeneo facials, exosome therapy and eyelash extensions. Appointments with certified technician Ashley Wojnowski.",
  telephone: "+1-905-920-7229",
  telephoneDisplay: "(905) 920-7229",
  email: "ashley@smoothskinniagara.com",
  address: {
    street: "5985 Ernest Crescent",
    locality: "Niagara Falls",
    region: "ON",
    postalCode: "L2H 0H8",
    country: "CA",
  },
  geo: { latitude: 43.0863771, longitude: -79.1448002 },
  social: {
    facebook: "https://www.facebook.com/eyelashextensionsniagarafalls/",
    instagram: "https://www.instagram.com/smooth_skin_niagara/",
  },
  directionsUrl: "https://maps.app.goo.gl/fMvuTENjgikkLwFP7",
  // Genuine studio images used for the LocalBusiness `image` property. The
  // logo is kept separately on `logo`.
  images: [
    "/assets/ashley-1.png",
    "/assets/ashley-about.jpg",
    "/assets/smooth-skin-tech.png",
    "/assets/laser.jpg",
  ],
  // Display strings matching the structured openingHoursSpecification below.
  hours: [
    { days: "Mon", time: "10 a.m. – 3 p.m." },
    { days: "Tue & Thu", time: "9 a.m. – 8 p.m." },
    { days: "Wed", time: "9 a.m. – 5 p.m." },
    { days: "Fri", time: "9 a.m. – 3 p.m." },
    { days: "Every other Sat", time: "9 a.m. – 12 p.m." },
    { days: "Sun", time: "Closed" },
  ],
  // Note: "every other Saturday" cannot be expressed in schema.org opening
  // hours, so Saturday is listed as a regular weekly 9-12 slot.
  openingHours: [
    { dayOfWeek: "Monday", opens: "10:00", closes: "15:00" },
    {
      dayOfWeek: ["Tuesday", "Thursday"],
      opens: "09:00",
      closes: "20:00",
    },
    { dayOfWeek: "Wednesday", opens: "09:00", closes: "17:00" },
    { dayOfWeek: "Friday", opens: "09:00", closes: "15:00" },
    { dayOfWeek: "Saturday", opens: "09:00", closes: "12:00" },
  ],
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2913.862739530366!2d-79.1448002!3d43.0863771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d344f9c1b60a79%3A0x415f82f9f0ae72bd!2sSmooth%20Skin%20Niagara!5e0!3m2!1sen!2suk!4v1788992224588!5m2!1sen!2suk",
};

const AREA_SERVED = {
  "@type": "City",
  name: "Niagara Falls",
  "@id": "https://en.wikipedia.org/wiki/Niagara_Falls,_Ontario",
};

export interface ServiceInfo {
  /** URL-safe slug used to build the service @id fragment. */
  slug: string;
  /** Consumer-facing service name (shared with the treatments directory). */
  name: string;
  serviceType: string;
  path: string;
  description: string;
  image: string;
  /** Published per-session price range in CAD. Omit when no prices are public. */
  priceRange?: { low: number; high: number };
}

export const SERVICES: ServiceInfo[] = [
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    serviceType: "Laser hair removal",
    path: "/laser-hair-removal",
    description:
      "Soprano ICE Platinum laser hair removal treatments for the face and body at Smooth Skin Niagara in Niagara Falls, Ontario.",
    image: "/assets/laser.jpg",
    priceRange: LASER_PRICE_RANGE,
  },
  {
    slug: "edermastamp-microneedling",
    name: "Microneedling CIT",
    serviceType: "Microneedling (collagen induction therapy)",
    path: "/edermastamp-microneedling",
    description:
      "Professional eDermaStamp microneedling at Smooth Skin Niagara in Niagara Falls for the appearance of fine lines, acne scars, uneven texture and aging skin.",
    image: "/assets/microneedling.jpg",
    priceRange: { low: 350, high: 550 },
  },
  {
    slug: "celluma-led-light-therapy",
    name: "Celluma LED Light Therapy",
    serviceType: "LED light therapy",
    path: "/celluma-led-light-therapy",
    description:
      "Celluma LED light therapy sessions at Smooth Skin Niagara in Niagara Falls, Ontario.",
    image: "/assets/celluma.jpg",
    priceRange: { low: 30, high: 60 },
  },
  {
    slug: "exosome-therapy",
    name: "Exosome Therapy",
    serviceType: "Exosome therapy",
    path: "/exosome-therapy",
    description:
      "Topical exosome therapy at Smooth Skin Niagara in Niagara Falls — serums that support skin renewal, hydration and radiance after microneedling, laser and other aesthetic treatments.",
    image: "/assets/exosomes/MSC_Exosomes_Edited3.webp",
  },
  {
    slug: "readymedical",
    name: "ReadyMedical Healing Solutions",
    serviceType: "Post-treatment healing solutions",
    path: "/readymedical",
    description:
      "Ready-to-mix sterile ReadyMedical healing solutions applied during and after microneedling, laser, RF and other aesthetic treatments at Smooth Skin Niagara.",
    image: "/assets/readymedical/ready-medical-hero-1.jpg",
  },
  {
    slug: "oxygeneo-3-1-super-facial",
    name: "OxyGeneo 3-in-1 Super Facial",
    serviceType: "Facial treatment",
    path: "/oxygeneo-3-1-super-facial",
    description:
      "OxyGeneo 3-in-1 Super Facial treatments at Smooth Skin Niagara in Niagara Falls — exfoliate, oxygenate and infuse for smoother, hydrated, radiant-looking skin.",
    image: "/assets/oxygenero.jpg",
    priceRange: { low: 185, high: 285 },
  },
  {
    slug: "eyelash-extensions",
    name: "Eyelash Extensions & Lash Lift",
    serviceType: "Eyelash extensions and lash lift",
    path: "/eyelash-extensions",
    description:
      "Classic, hybrid and volume eyelash extensions plus lash lift & tint in Niagara Falls, applied by an Xtreme Lashes Certified Master Stylist at Smooth Skin Niagara.",
    image: "/assets/eyelash.jpg",
    priceRange: { low: 90, high: 190 },
  },
];

export function serviceBySlug(slug: string): ServiceInfo | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Canonical path, e.g. "/laser-hair-removal". Resolved against metadataBase. */
  path: string;
  /** Set false for utility/form pages that must stay out of the index. */
  index?: boolean;
  /** Open Graph / Twitter image paths. Defaults to the studio logo. */
  images?: string[];
  keywords?: string[];
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  images,
  keywords,
}: PageMetadataOptions): Metadata {
  const imageList = (images?.length ? images : [OG_IMAGE_PATH]).map(
    (src) => `${SITE_URL}${src}`,
  );
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_CA",
      type: "website",
      images: imageList,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageList,
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: `${SITE_URL}/`,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    logo: `${SITE_URL}${OG_IMAGE_PATH}`,
    image: BUSINESS.images.map((src) => `${SITE_URL}${src}`),
    priceRange: "$$",
    currenciesAccepted: "CAD",
    founder: {
      "@type": "Person",
      name: "Ashley Wojnowski",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    hasMap: BUSINESS.directionsUrl,
    areaServed: AREA_SERVED,
    openingHoursSpecification: BUSINESS.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [BUSINESS.social.facebook, BUSINESS.social.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#services`,
      name: "Treatments & Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${SITE_URL}${service.path}#service`,
          name: service.name,
          url: `${SITE_URL}${service.path}`,
        },
      })),
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-CA",
  };
}

export function serviceJsonLd(service: ServiceInfo) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${service.path}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: `${SITE_URL}${service.path}`,
    image: `${SITE_URL}${service.image}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
    ...(service.priceRange && {
      offers: {
        "@type": "AggregateOffer",
        url: `${SITE_URL}${service.path}`,
        priceCurrency: "CAD",
        lowPrice: service.priceRange.low,
        highPrice: service.priceRange.high,
        availability: "https://schema.org/InStock",
      },
    }),
  };
}

export function servicesItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/treatments#itemlist`,
    name: "Treatments & Services at Smooth Skin Niagara",
    url: `${SITE_URL}/treatments`,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${SITE_URL}${service.path}#service`,
        name: service.name,
        url: `${SITE_URL}${service.path}`,
        provider: { "@id": BUSINESS_ID },
        areaServed: AREA_SERVED,
      },
    })),
  };
}

const FAQ_BLOCK_TAGS = new Set([
  "address",
  "article",
  "aside",
  "blockquote",
  "div",
  "dl",
  "dt",
  "dd",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hr",
  "main",
  "nav",
  "ol",
  "p",
  "pre",
  "section",
  "table",
  "tr",
  "ul",
]);

/** Flattens an FAQ answer rendered in JSX into plain text for JSON-LD. */
export function reactNodeToText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(reactNodeToText).join("");
  if (isValidElement(node)) {
    const tag = typeof node.type === "string" ? node.type : "";
    const text = reactNodeToText(
      (node.props as { children?: ReactNode }).children,
    );
    if (tag === "li") return `${text}. `;
    if (FAQ_BLOCK_TAGS.has(tag)) return `${text} `;
    return text;
  }
  return "";
}

export function faqPageJsonLd(questions: { q: string; a: ReactNode }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text: reactNodeToText(a).replace(/\s+/g, " ").trim(),
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
