import type { Metadata } from "next";
import OxyGeneoPage from "@/components/OxyGeneoPage";
import { JsonLd } from "@/components/JsonLd";
import { oxygeneoFaqCategories } from "@/lib/oxygeneo-faq";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  serviceBySlug,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title:
    "OxyGeneo Facial Niagara Falls | 3-in-1 Super Facial | Smooth Skin Niagara",
  description:
    "Experience the OxyGeneo 3-in-1 Super Facial in Niagara Falls. Exfoliate, oxygenate and infuse your skin with personalized treatment options for smoother, hydrated and radiant-looking skin.",
  path: "/oxygeneo-3-1-super-facial",
});

export default function OxygeneoSuperFacialPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd(serviceBySlug("oxygeneo-3-1-super-facial")!)}
      />
      <JsonLd
        data={faqPageJsonLd(
          oxygeneoFaqCategories.flatMap((c) => c.questions),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: "OxyGeneo 3-in-1 Super Facial",
            path: "/oxygeneo-3-1-super-facial",
          },
        ])}
      />
      <OxyGeneoPage />
    </>
  );
}
