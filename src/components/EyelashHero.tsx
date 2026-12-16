"use client";

import * as ButtonModule from "@/components/design-system/core/Button";
import * as GoogleReviewsModule from "@/components/design-system/trust/GoogleReviews";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { useConsultation } from "@/components/ConsultationModal";

const Button: any = (ButtonModule as any).Button;
const GoogleReviews: any = (GoogleReviewsModule as any).GoogleReviews;

const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function EyelashHero() {
  const { open: openConsultation } = useConsultation();
  return (
    <section
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border-b-2 border-[#bfae97] bg-olive-50",
        "min-h-0 lg:min-h-[720px]",
      )}
    >
      {/* Full-bleed background image */}
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center bg-no-repeat",
          "bg-[url('/assets/eyelash-extensions-hero-2.jpg')]",
        )}
      />

      {/* Soft ivory wash behind the centered copy for readability on all screens */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 75% at 50% 45%, rgba(251,250,247,0.94) 0%, rgba(251,250,247,0.8) 50%, rgba(251,250,247,0.35) 80%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(251,250,247,0.55) 0%, transparent 25%, transparent 70%, rgba(251,250,247,0.7) 100%)",
        }}
      />

      {/* Main content */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-center",
          "max-w-[var(--container-max)] px-5 pt-[40px] pb-[52px] sm:px-8 lg:px-[53px] lg:py-0",
        )}
      >
        <div
          className={cn(
            "flex flex-col items-center text-center",
            "w-full max-w-[680px]",
          )}
        >
          {/* Eyebrow */}
          <div
            className={cn(
              "flex items-center justify-center gap-3.5",
              "mb-[20px] lg:mb-[28px]",
            )}
          >
            <h1
              className={cn(
                "m-0 text-[11px] font-semibold uppercase tracking-[0.16em]",
                "font-[var(--font-body)] text-[var(--olive-600)]",
              )}
            >
              Eyelash Extensions{" "}
              <span className="text-[var(--olive-700)]">· Niagara Falls</span>
            </h1>
            <span className={cn("h-px w-12", "bg-[var(--olive-600)]")} />
          </div>

          {/* Headline */}
          <p
            className={cn(
              "font-normal",
              "font-[var(--font-display)] text-[44px] leading-[1.05] text-[var(--ink-900)] lg:text-[80px] mt-0 mr-0 mb-[18px] ml-0 text-center lg:mb-[28px]",
            )}
          >
            Wake Up With{" "}
            <br className="hidden md:inline" />
            Lashes You <em style={{ fontStyle: "italic" }}>Love</em>.
          </p>

          {/* Subheadline */}
          <p
            className={cn(
              "text-lg leading-normal lg:leading-relaxed",
              "font-[var(--font-body)] text-[var(--ink-600)] mt-0 mr-0 mb-[28px] ml-0 max-w-[520px] text-center lg:mb-[40px]",
            )}
          >
            Professional classic, hybrid and volume eyelash extensions in
            Niagara Falls, applied by an Xtreme Lashes Certified Master Stylist
            with advanced training in Russian Volume techniques. Every lash set
            is customized to complement your eye shape, natural lashes and
            desired look.
          </p>

          {/* CTAs */}
          <div
            className={cn(
              "flex flex-wrap items-center justify-center gap-4",
              "mb-[24px] lg:mb-[32px]",
            )}
          >
            <Button
              variant="primary"
              icon={<Arrow />}
              onClick={openConsultation}
              style={{ whiteSpace: "normal", flexShrink: 1 }}
            >
              I want a Free Consultation
            </Button>
            <a
              href="#pricing"
              className={cn(
                "text-base font-semibold underline underline-offset-4 transition-colors hover:text-olive-700",
                "font-[var(--font-body)] text-[var(--ink-900)]",
              )}
            >
              View Pricing
            </a>
          </div>

          <GoogleReviews rating={GOOGLE_RATING} count={GOOGLE_REVIEW_COUNT} />
        </div>
      </div>
    </section>
  );
}
