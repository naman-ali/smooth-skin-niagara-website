"use client";

import * as ButtonModule from "@/components/design-system/core/Button";
import type { ButtonProps } from "@/components/design-system/core/Button";
import React, { useCallback, useEffect, useState } from "react";
import { useConsultation } from "@/components/ConsultationModal";
import { laserFaqCategories } from "@/lib/laser-faq";

const Button = (ButtonModule as unknown as { Button: React.FC<ButtonProps> })
  .Button;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia(query);
    const update = () => setMatches(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export interface FaqItem {
  q: string;
  a: React.ReactNode;
}

export interface FaqCategory {
  id: string;
  label: string;
  heading: string;
  description: string;
  icon: (props: { color?: string }) => React.JSX.Element;
  questions: FaqItem[];
}

const defaultCategories: FaqCategory[] = laserFaqCategories;

export interface FaqSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  categories?: FaqCategory[];
  cta?: React.ReactNode;
}

function CategoryNav({
  categories,
  activeCategory,
  onSelect,
}: {
  categories: FaqCategory[];
  activeCategory: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav className="flex flex-col gap-[12px]">
      {categories.map((cat, i) => {
        const isActive = i === activeCategory;
        const Icon = cat.icon;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(i)}
            className="flex items-center gap-[14px] w-full pt-[18px] pr-[20px] pb-[18px] pl-[20px] text-left rounded-[14px] cursor-pointer"
            style={{
              background: isActive ? "var(--olive-100)" : "transparent",
              border: isActive
                ? "1px solid var(--olive-200)"
                : "1px solid var(--color-border)",
              transition: "all 0.15s ease",
            }}
          >
            <span
              style={{
                color: isActive
                  ? "var(--color-brand-primary)"
                  : "var(--color-text-secondary)",
              }}
            >
              <Icon
                color={
                  isActive
                    ? "var(--color-brand-primary)"
                    : "var(--color-text-secondary)"
                }
              />
            </span>
            <span className="flex-1 min-w-0">
              <span
                className="block font-[var(--font-body)] text-[15px] font-semibold"
                style={{
                  color: isActive
                    ? "var(--color-text-primary)"
                    : "var(--color-text-secondary)",
                }}
              >
                {cat.heading}
              </span>
              <span className="block font-[var(--font-body)] text-[13px] text-[var(--color-text-secondary)] mt-[2px]">
                {cat.description}
              </span>
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-text-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        );
      })}
    </nav>
  );
}

function ConsultationCard({ mobile = false }: { mobile?: boolean }) {
  const { open } = useConsultation();
  return (
    <div
      className="bg-[#fff] rounded-[16px]"
      style={{
        marginTop: mobile ? 40 : 0,
        padding: mobile ? "28px 20px" : "28px 24px",
        border: "1px solid var(--color-border)",
        boxShadow: "0 2px 14px rgba(0,0,0,0.04)",
        textAlign: mobile ? "center" : "left",
      }}
    >
      <h4
        className="font-[var(--font-display)] font-medium text-[var(--color-text-primary)] mt-0 mr-0 mb-[10px] ml-0"
        style={{ fontSize: mobile ? 22 : 20 }}
      >
        Still have a question?
      </h4>
      <p className="font-[var(--font-body)] text-[15px] leading-[1.6] text-[var(--color-text-secondary)] mt-0 mr-0 mb-[20px] ml-0">
        We are happy to help. Call, text, or book a free consultation and we
        will answer anything you are unsure about.
      </p>
      <Button
        variant="primary"
        onClick={open}
        style={mobile ? { width: "100%" } : undefined}
      >
        I want a Free Consultation →
      </Button>
      <a
        href="tel:+19059207229"
        className="block mt-[16px] font-[var(--font-body)] text-[16px] font-semibold text-[var(--color-brand-primary)] no-underline"
      >
        (905) 920-7229
      </a>
      <span className="block font-[var(--font-body)] text-[13px] text-[var(--color-text-secondary)]">
        Call or Text
      </span>
    </div>
  );
}

function QuestionItem({
  question,
  isOpen,
  onClick,
  compact,
  id,
}: {
  question: { q: string; a: React.ReactNode };
  isOpen: boolean;
  onClick: () => void;
  compact?: boolean;
  id: string;
}) {
  const baseStyle: React.CSSProperties = {
    background: "#fff",
    border: "1px solid var(--color-border)",
    borderRadius: compact ? 12 : 14,
    padding: compact ? "18px 16px" : "20px 22px",
  };
  if (compact) {
    baseStyle.minHeight = 56;
  } else {
    baseStyle.transition = "box-shadow 0.15s ease";
  }

  return (
    <div style={baseStyle}>
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent p-0 text-left"
        style={{ gap: compact ? 14 : 16 }}
      >
        <span
          className="font-[var(--font-body)] font-semibold text-[var(--color-text-primary)] m-0 leading-[1.4]"
          style={{ fontSize: compact ? 15 : 16 }}
        >
          {question.q}
        </span>
        <span
          className="shrink-0 font-[var(--font-body)] text-[var(--color-brand-primary)] leading-[1]"
          style={{ fontSize: compact ? 20 : 22 }}
          aria-hidden="true"
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <div
        id={id}
        role="region"
        hidden={!isOpen}
        className="font-[var(--font-body)] text-[var(--color-text-secondary)]"
        style={{
          marginTop: compact ? 12 : 14,
          paddingTop: compact ? 14 : 18,
          borderTop: "1px solid var(--color-border)",
          fontSize: compact ? 16 : 15,
          lineHeight: compact ? 1.6 : 1.65,
        }}
      >
        {question.a}
      </div>
    </div>
  );
}

export function FaqSection({
  eyebrow = "FREQUENTLY ASKED QUESTIONS",
  heading = "Your Questions, Answered",
  subheading = "Everything you want to know before starting treatment. Find clear answers about results, comfort, preparation, pricing, and what to expect from your treatment.",
  categories: categoriesProp,
  cta,
}: FaqSectionProps = {}) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const categories = categoriesProp ?? defaultCategories;

  const selectCategory = useCallback((index: number) => {
    setActiveCategory(index);
    setOpenQuestion(null);
  }, []);

  const toggleQuestion = (index: number) => {
    setOpenQuestion((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-16 px-3 lg:py-[90px] lg:px-[53px] bg-[var(--olive-50)]">
      <div className="relative max-w-[var(--container-max)] mt-0 mr-auto mb-0 ml-auto">
        <div className="text-center mb-[56px]">
          <div className="flex items-center justify-center gap-[13px] mb-[22px]">
            <span className="font-[var(--font-body)] text-[12px] tracking-[0.16em] uppercase text-[var(--color-brand-primary)] font-bold">
              {eyebrow}
            </span>
            <span className="w-[48px] h-[1px] bg-[var(--color-border-strong)]" />
          </div>
          <h2 className="text-balance font-[var(--font-display)] font-normal text-[36px] leading-[1.1] lg:text-[48px] text-[var(--color-text-primary)] mt-0 mr-0 mb-[16px] ml-0">
            {heading}
          </h2>
          <p className="font-[var(--font-body)] text-[17px] leading-[1.6] text-[var(--color-text-secondary)] mt-0 mr-auto mb-0 ml-auto max-w-[620px]">
            {subheading}
          </p>
        </div>

        {isDesktop ? (
          <div
            className="grid gap-[56px] items-start"
            style={{ gridTemplateColumns: "minmax(280px, 30%) 1fr" }}
          >
            <div className="sticky top-[40px]" style={{ alignSelf: "start" }}>
              <CategoryNav
                categories={categories}
                activeCategory={activeCategory}
                onSelect={selectCategory}
              />
              {cta === undefined && (
                <div className="mt-[24px]">
                  <ConsultationCard />
                </div>
              )}
              {cta !== undefined && cta !== null && (
                <div className="mt-[24px]">{cta}</div>
              )}
            </div>
            <div>
              {categories.map((cat, ci) => (
                <div
                  key={cat.id}
                  hidden={ci !== activeCategory}
                  className="flex flex-col gap-[14px]"
                >
                  {cat.questions.map((item, i) => {
                    const isOpen = ci === activeCategory && openQuestion === i;
                    return (
                      <QuestionItem
                        key={i}
                        id={`faq-${cat.id}-${i}`}
                        question={item}
                        isOpen={isOpen}
                        onClick={() => toggleQuestion(i)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-[12px]">
              {categories
                .flatMap((cat) => cat.questions)
                .map((item, i) => {
                  const isOpen = openQuestion === i;
                  return (
                    <QuestionItem
                      key={i}
                      id={`faq-m-${i}`}
                      question={item}
                      isOpen={isOpen}
                      onClick={() => toggleQuestion(i)}
                      compact
                    />
                  );
                })}
            </div>
            {cta === undefined ? <ConsultationCard mobile /> : cta}
          </>
        )}
      </div>
    </section>
  );
}
