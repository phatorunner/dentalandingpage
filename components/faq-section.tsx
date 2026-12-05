import { FaqAccordion } from "@/components/faq-accordion";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full py-6 sm:py-8"
    >
      <div className="w-full rounded-[14px] border border-[#0B1D1E]/10 bg-[#0B2224] px-5 py-16 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:rounded-[18px] sm:px-0 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1400px] sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#8CE0DA]">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="mt-1.5 text-balance text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-white"
              >
                Practical answers before you start
              </h2>
              <p className="mt-3 max-w-[38ch] text-pretty text-sm font-normal leading-[1.45] text-[#B7D0D1]">
                Timelines, budgets, compliance, and equipment sourcing explained
                without guesswork.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
