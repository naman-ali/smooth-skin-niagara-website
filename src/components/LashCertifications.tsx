"use client";

import { Award } from "lucide-react";

const qualifications = [
  "Xtreme Lashes Certified Lash Master Stylist",
  "Russian Volume Eyelash Extensions Certificate of Excellence",
  "Xtreme Lashes Certified Lash Stylist",
  "XLC Independent Educator Certificate",
  "LashPRO Lash Lift Technician Certification",
  "Over 10 Years of Beauty Industry Experience",
  "Professional Lash Education & Training Experience",
  "WALAD Member — World Association of Lash and Development",
];

const certificateImages = [
  {
    src: "/assets/LashMasterCerft-1-300x231-5a034677d8044-1.jpg",
    alt: "Xtreme Lashes Certified Lash Master Stylist certificate",
  },
  {
    src: "/assets/RussVolCerft-213x300-5a034684a90c5-1.jpg",
    alt: "Russian Volume Eyelash Extensions Certificate of Excellence",
  },
  {
    src: "/assets/XTREME-CERTIFICATE-Fix-300x220-5a03444294098-1.png",
    alt: "Xtreme Lashes Certified Lash Stylist certificate",
  },
  {
    src: "/assets/XtremeIEcert.jpg",
    alt: "XLC Independent Educator certificate",
  },
  {
    src: "/assets/LashLiftCerft-300x196-5a0346dd271d2-1.jpg",
    alt: "LashPRO Lash Lift Technician certificate",
  },
];

export function LashCertifications() {
  return (
    <section className="pt-[90px] px-3 pb-[90px] lg:px-[53px] bg-[var(--olive-100)]">
      <div className="mx-auto max-w-[var(--container-max)]">
        <div className="text-center mb-[48px]">
          <div className="flex items-center justify-center gap-[13px] mb-[22px]">
            <span className="font-[var(--font-body)] text-[12px] tracking-[0.16em] uppercase text-[var(--color-brand-primary)] font-bold">
              Professional Qualifications
            </span>
            <span className="w-[48px] h-[1px] bg-[var(--color-border-strong)]" />
          </div>
          <h2 className="font-[var(--font-display)] font-normal text-[36px] leading-[1.1] lg:text-[48px] text-[var(--color-text-primary)] mt-0 mr-0 mb-[16px] ml-0">
            Advanced Lash Artistry &amp; Professional Certifications
          </h2>
          <p className="font-[var(--font-body)] text-[17px] leading-[1.6] text-[var(--color-text-secondary)] mt-0 mr-auto mb-0 ml-auto max-w-[680px]">
            Every lash set is applied by an Xtreme Lashes Certified Master
            Stylist, backed by advanced training and ongoing professional
            lash education.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {qualifications.map((qualification) => (
            <div
              key={qualification}
              className="flex items-start gap-[12px] rounded-[14px] border border-[var(--color-border)] bg-olive-50 px-5 py-4"
            >
              <Award
                size={20}
                strokeWidth={1.5}
                className="mt-[2px] shrink-0 text-[var(--color-brand-primary)]"
              />
              <span className="font-[var(--font-body)] text-[14px] font-medium leading-[1.5] text-[var(--color-text-primary)]">
                {qualification}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-[32px] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {certificateImages.map((cert) => (
            <div
              key={cert.src}
              className="aspect-[4/3] overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-white p-3 shadow-sm"
            >
              <img
                src={cert.src}
                alt={cert.alt}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <p className="mt-[28px] text-center font-[var(--font-body)] text-[14px] text-[var(--color-text-secondary)]">
          <a
            href="/about-us"
            className="font-semibold text-[var(--color-brand-primary)] no-underline"
          >
            View Ashley&rsquo;s full training and certifications
          </a>
        </p>
      </div>
    </section>
  );
}
