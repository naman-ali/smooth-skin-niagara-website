import { ReactNode } from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { laserFaqCategories } from "@/lib/laser-faq";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  serviceBySlug,
  serviceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Laser Hair Removal in Niagara Falls | Smooth Skin Niagara",
  description:
    "Explore Soprano ICE Platinum laser hair removal at Smooth Skin Niagara in Niagara Falls. See treatment areas, what to expect and consultation options.",
  path: "/laser-hair-removal",
});

export default function LaserHairRemovalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={serviceJsonLd(serviceBySlug("laser-hair-removal")!)} />
      <JsonLd
        data={faqPageJsonLd(
          laserFaqCategories.flatMap((c) => c.questions),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Laser Hair Removal", path: "/laser-hair-removal" },
        ])}
      />
      {children}
    </>
  );
}
