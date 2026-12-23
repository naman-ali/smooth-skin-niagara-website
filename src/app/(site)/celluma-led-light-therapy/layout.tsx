import { ReactNode } from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { cellumaFaqCategories } from "@/lib/celluma-faq";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  serviceBySlug,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Celluma LED Light Therapy in Niagara Falls | Smooth Skin Niagara",
  description:
    "Explore Celluma LED light therapy in Niagara Falls for skin-focused sessions. View 15, 20 and 30 minute options and book a consultation.",
  path: "/celluma-led-light-therapy",
});

export default function CellumaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd(serviceBySlug("celluma-led-light-therapy")!)}
      />
      <JsonLd
        data={faqPageJsonLd(
          cellumaFaqCategories.flatMap((c) => c.questions),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: "Celluma LED Light Therapy",
            path: "/celluma-led-light-therapy",
          },
        ])}
      />
      {children}
    </>
  );
}
