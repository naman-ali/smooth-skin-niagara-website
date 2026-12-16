"use client";

import React, { useEffect, useRef } from "react";
import * as TestimonialQuoteModule from "@/components/design-system/trust/TestimonialQuote";

const TestimonialQuote: any = (TestimonialQuoteModule as any).TestimonialQuote;

type AshleySectionVariant = "default" | "lashes";

const sectionContent: Record<
  AshleySectionVariant,
  {
    eyebrow: string;
    title: string;
    titleClassName: string;
    subtitle: string;
    paragraphs: React.ReactNode[];
    imageAlt: string;
  }
> = {
  default: {
    eyebrow: "Meet Ashley",
    title: "Ashley",
    titleClassName:
      "font-[var(--font-display)] font-medium text-[36px] leading-[1.1] lg:text-[48px] text-[var(--color-text-primary)] mt-0 mr-0 mb-[8px] ml-0",
    subtitle: "The expert behind Smooth Skin Niagara",
    paragraphs: [
      <>
        Ashley is the founder of Smooth Skin Niagara and personally performs
        every treatment. With more than 10 years of experience, she is known
        for her thoughtful, professional approach and her ability to make every
        client feel comfortable and confident right away.
      </>,
    ],
    imageAlt: "Ashley Romano, founder of Smooth Skin Niagara",
  },
  lashes: {
    eyebrow: "Meet Ashley",
    title: "Meet Your Certified Master Lash Stylist",
    titleClassName:
      "font-[var(--font-display)] font-medium text-[30px] leading-[1.15] lg:text-[40px] text-[var(--color-text-primary)] mt-0 mr-0 mb-[8px] ml-0",
    subtitle: "Xtreme Lashes Certified Professional & Trained Lash Educator",
    paragraphs: [
      <>
        Ashley is an Xtreme Lashes Certified Master Stylist and trained lash
        educator with advanced certification in Russian Volume eyelash
        extensions.
      </>,
      <>
        Her expertise combines precision application, customized lash styling
        and advanced techniques, with an emphasis on natural lash health,
        comfort and retention.
      </>,
      <>
        From subtle classic lashes to beautifully layered volume sets, each
        appointment is tailored to complement your individual features.
      </>,
    ],
    imageAlt:
      "Ashley, Xtreme Lashes Certified Master Lash Stylist in Niagara Falls",
  },
};

export function AshleySection({
  variant = "default",
}: {
  variant?: AshleySectionVariant;
}) {
  const content = sectionContent[variant];
  const rightTestimonials = [
    {
      quote: (
        <>
          Ashley is <strong>extremely kind, knowledgeable</strong>, and truly
          amazing at what she does. She makes you feel{" "}
          <strong>comfortable instantly</strong>.
        </>
      ),
      author: "Bri McKinnon",
    },
    {
      quote: (
        <>
          Ashley made me <strong>feel at ease right away</strong>, talking me
          through appointments and the entire process.
        </>
      ),
      author: "Stephanie D",
    },
  ];

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const onFrame = () => {
      if (window.innerWidth < 1024) {
        cardRefs.current.forEach((el) => {
          if (el) el.style.transform = "none";
        });
        raf = requestAnimationFrame(onFrame);
        return;
      }
      const now = performance.now() / 1000;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const phase = i * Math.PI;
        const loopX = Math.sin(now * 0.8 + phase) * 6;
        const loopY = Math.cos(now * 0.6 + phase) * 5;

        const mouseX = (mouse.current.x / window.innerWidth - 0.5) * 14;
        const mouseY = (mouse.current.y / window.innerHeight - 0.5) * 12;
        el.style.transform = `translate3d(${loopX + mouseX}px, ${loopY + mouseY}px, 0)`;
        el.style.willChange = "transform";
      });
      raf = requestAnimationFrame(onFrame);
    };
    raf = requestAnimationFrame(onFrame);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="relative pt-[90px] px-3 pb-[90px] lg:px-[53px] overflow-hidden"
      style={{
        backgroundImage: "url('/assets/ashley-section-background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "var(--olive-100)",
      }}
    >
      <div className="relative max-w-[var(--container-max)] mt-0 mr-auto mb-0 ml-auto flex flex-wrap gap-[32px] items-start">
        <img
          src="/assets/ashley-1.png"
          alt={content.imageAlt}
          className="w-full max-w-[480px] h-[400px] sm:h-[460px] object-cover object-top mx-auto lg:hidden"
          style={{
            filter: "drop-shadow(0 20px 32px rgba(79, 91, 58, 0.16))",
          }}
        />
        <div className="w-full min-w-0 lg:flex-[1_1_320px] lg:min-w-[280px] lg:max-w-[380px]">
          <div className="flex items-center gap-[13px] mb-[22px]">
            <span className="font-[var(--font-body)] text-[12px] tracking-[0.16em] uppercase text-[var(--color-brand-primary)] font-bold">
              {content.eyebrow}
            </span>
            <span className="w-[48px] h-[1px] bg-[var(--color-border-strong)]" />
          </div>
          <h2
            className={content.titleClassName}
            style={{
              textShadow:
                "0 1px 12px var(--olive-50), 0 1px 3px var(--olive-50)",
            }}
          >
            {content.title}
          </h2>
          <h3
            className="font-[var(--font-display)] font-normal text-[22px] leading-[1.3] text-[var(--color-brand-deep)] mt-0 mr-0 mb-[22px] ml-0"
            style={{
              textShadow:
                "0 1px 12px var(--olive-50), 0 1px 3px var(--olive-50)",
            }}
          >
            {content.subtitle}
          </h3>
          <div className="mt-0 mr-0 mb-[26px] ml-0">
            {content.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="font-[var(--font-body)] text-[16px] leading-[1.7] text-[var(--color-text-primary)] m-0 mb-[16px] last:mb-0"
                style={{
                  textShadow:
                    "0 1px 14px var(--olive-50), 0 1px 4px var(--olive-50), 0 1px 4px var(--olive-50)",
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="hidden lg:block">
            <TestimonialQuote
              quote={
                <>
                  Ashley was <strong>clear, professional</strong>, and I truly
                  appreciated her <strong>patience and guidance</strong>. What a
                  wonderful human being.
                </>
              }
              author="Anderson Lopez Pena"
              rating={5}
            />
          </div>
        </div>
        <div className="hidden lg:block lg:flex-[0_1_32%] lg:min-w-0" />
        <div className="hidden lg:flex w-full min-w-0 lg:flex-[1_1_260px] lg:min-w-[260px] lg:max-w-[340px] flex-col gap-[18px]">
          {rightTestimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="will-change-transform"
            >
              <TestimonialQuote quote={t.quote} author={t.author} rating={5} />
            </div>
          ))}
        </div>
        <div className="w-full lg:hidden flex flex-col gap-[18px]">
          <TestimonialQuote
            quote={
              <>
                Ashley was <strong>clear, professional</strong>, and I truly
                appreciated her <strong>patience and guidance</strong>. What a
                wonderful human being.
              </>
            }
            author="Anderson Lopez Pena"
            rating={5}
          />
          {rightTestimonials.map((t, i) => (
            <TestimonialQuote
              key={i}
              quote={t.quote}
              author={t.author}
              rating={5}
            />
          ))}
        </div>
      </div>
      <img
        src="/assets/ashley-1.png"
        alt={content.imageAlt}
        className="hidden lg:block absolute bottom-0 left-1/2 -translate-x-1/2 h-[90%] w-auto object-contain pointer-events-none"
        style={{
          filter: "drop-shadow(0 24px 40px rgba(79, 91, 58, 0.18))",
        }}
      />
    </section>
  );
}
