"use client";

import React, { useState } from "react";
import * as ButtonModule from "@/components/design-system/core/Button";
import { useConsultation } from "@/components/ConsultationModal";
import { eyelashFaqItems } from "@/lib/eyelash-faq";

const Button: any = (ButtonModule as any).Button;

const faqItems = eyelashFaqItems;

export function EyelashFaq() {
  const { open: openConsultation } = useConsultation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="pt-[90px] px-3 pb-[90px] lg:px-[53px] bg-[var(--olive-50)]">
      <div className="max-w-[920px] mt-0 mr-auto mb-0 ml-auto">
        <div className="text-center mb-[56px]">
          <div className="flex items-center justify-center gap-[13px] mb-[22px]">
            <span className="font-[var(--font-body)] text-[12px] tracking-[0.16em] uppercase text-[var(--color-brand-primary)] font-bold">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <span className="w-[48px] h-[1px] bg-[var(--color-border-strong)]" />
          </div>
          <h2 className="font-[var(--font-display)] font-normal text-[36px] leading-[1.1] lg:text-[48px] text-[var(--color-text-primary)] mt-0 mr-0 mb-[16px] ml-0">
            Your Questions, Answered
          </h2>
          <p className="font-[var(--font-body)] text-[17px] leading-[1.6] text-[var(--color-text-secondary)] mt-0 mr-auto mb-0 ml-auto max-w-[620px]">
            Everything you want to know about eyelash extensions, lash lifts,
            aftercare and what to expect during your appointment.
          </p>
        </div>

        <div className="flex flex-col gap-[14px]">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            const answerId = `eyelash-faq-${i}`;
            return (
              <div
                key={i}
                className="bg-[#fff] rounded-[14px] pt-[20px] pr-[22px] pb-[20px] pl-[22px]"
                style={{
                  border: "1px solid var(--color-border)",
                  transition: "box-shadow 0.15s ease",
                  boxShadow: isOpen ? "0 4px 16px rgba(37,38,36,0.04)" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full cursor-pointer items-center justify-between gap-[16px] border-0 bg-transparent p-0 text-left"
                >
                  <span className="font-[var(--font-body)] text-[16px] font-semibold text-[var(--color-text-primary)] m-0 leading-[1.4]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-[var(--font-body)] text-[22px] text-[var(--color-brand-primary)] leading-[1]"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  id={answerId}
                  role="region"
                  hidden={!isOpen}
                  className="mt-[14px] pt-[18px] font-[var(--font-body)] text-[15px] leading-[1.65] text-[var(--color-text-secondary)]"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="mt-[48px] pt-[28px] pr-[24px] pb-[28px] pl-[24px] bg-[#fff] rounded-[16px] text-center"
          style={{
            border: "1px solid var(--color-border)",
            boxShadow: "0 2px 14px rgba(0,0,0,0.04)",
          }}
        >
          <h4 className="font-[var(--font-display)] text-[22px] font-medium text-[var(--color-text-primary)] mt-0 mr-0 mb-[10px] ml-0">
            Still have a question?
          </h4>
          <p className="font-[var(--font-body)] text-[15px] leading-[1.6] text-[var(--color-text-secondary)] mt-0 mr-0 mb-[20px] ml-0">
            We are happy to help. Call, text, or send us a message and we will
            answer anything you are unsure about.
          </p>
          <Button
            variant="primary"
            onClick={openConsultation}
            style={{ whiteSpace: "normal", flexShrink: 1 }}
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
      </div>
    </section>
  );
}
