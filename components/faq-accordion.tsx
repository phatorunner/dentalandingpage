"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "How long does a typical clinic design and build take?",
    answer:
      "Design, engineering, and municipal permitting usually take 8 to 12 weeks. Construction and equipment installation take 12 to 18 weeks depending on square footage and base-building conditions.",
  },
  {
    question: "What budget range should we plan for?",
    answer:
      "Cosmetic and workflow refreshes typically start around £95,000, while full turnkey multi-operatory builds generally range from £250,000 to £650,000+ depending on imaging and chair specifications.",
  },
  {
    question: "Can you renovate while our clinic stays open?",
    answer:
      "Yes. For active practices we phase work behind dust-sealed containment walls and schedule loud or utility-shutoff tasks over evenings and weekends so patient care continues safely.",
  },
  {
    question: "How do you handle dental compliance and inspections?",
    answer:
      "Our drawings incorporate CQC and HTM 01-05 standards, sterilization room dirty-to-clean zoning, medical gas rules, and radiation shielding calculations before submission.",
  },
  {
    question: "Are we locked into specific dental equipment brands?",
    answer:
      "No. We work across major manufacturers including Dentsply Sirona, KaVo, Straumann, Ivoclar, and Align, and we can integrate equipment you already own into the new floor plan.",
  },
] as const;

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="border-t border-white/12">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-btn-${idx}`;

        return (
          <div key={item.question} className="border-b border-white/12">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-white transition-colors duration-200 hover:text-[#8CE0DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8CE0DA]"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="relative h-4 w-4 shrink-0"
              >
                <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-[#8CE0DA]" />
                <span
                  className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-[#8CE0DA] transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
                  style={{
                    transform: isOpen ? "rotate(0deg)" : "rotate(90deg)",
                    opacity: isOpen ? 0 : 1,
                  }}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="max-w-[64ch] pb-5 text-sm leading-[1.55] text-[#B7D0D1]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
