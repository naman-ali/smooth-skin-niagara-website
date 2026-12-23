import type { Metadata } from "next";
import TreatmentsPage from "@/components/TreatmentsPage";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbJsonLd,
  pageMetadata,
  servicesItemListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title:
    "Treatments & Services Menu | Smooth Skin Niagara, Niagara Falls",
  description:
    "Browse the full menu of treatments at Smooth Skin Niagara in Niagara Falls: laser hair removal, microneedling, LED light therapy, OxyGeneo facials, eyelash extensions, exosome therapy and more.",
  path: "/treatments",
  keywords: [
    "treatments Niagara Falls",
    "services menu Smooth Skin Niagara",
    "laser hair removal Niagara Falls",
    "microneedling Niagara Falls",
    "facials Niagara Falls",
    "eyelash extensions Niagara Falls",
    "LED light therapy Niagara Falls",
    "exosome therapy Niagara Falls",
  ],
});

export default function Treatments() {
  return (
    <>
      <JsonLd data={servicesItemListJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Treatments", path: "/treatments" },
        ])}
      />
      <TreatmentsPage />
    </>
  );
}
