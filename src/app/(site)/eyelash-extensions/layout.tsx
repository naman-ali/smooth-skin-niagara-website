import { ReactNode } from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { eyelashFaqItems } from "@/lib/eyelash-faq";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  serviceBySlug,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Eyelash Extensions & Lash Lift in Niagara Falls | Smooth Skin Niagara",
  description:
    "Classic, hybrid and volume eyelash extensions in Niagara Falls, applied by an Xtreme Lashes Certified Master Stylist trained in Russian Volume techniques. Lash lift & tint also available.",
  path: "/eyelash-extensions",
  keywords: [
    "eyelash extensions Niagara Falls",
    "certified master lash stylist",
    "Xtreme Lashes certified professional",
    "Russian Volume eyelash extensions",
    "lash lift and tint Niagara Falls",
    "professional lash educator",
    "customized lash styling",
  ],
});

export default function EyelashLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={serviceJsonLd(serviceBySlug("eyelash-extensions")!)} />
      <JsonLd data={faqPageJsonLd(eyelashFaqItems)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Eyelash Extensions", path: "/eyelash-extensions" },
        ])}
      />
      {children}
    </>
  );
}
