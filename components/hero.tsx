"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  { num: "01", title: "Architecture", detail: "Studio layouts & revamps" },
  { num: "02", title: "Equipment", detail: "Turnkey clinical supply" },
  { num: "03", title: "Rebranding", detail: "Identity & wayfinding" },
  { num: "04", title: "Websites", detail: "Bespoke patient booking" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section aria-labelledby="hero-heading" className="pb-3 sm:pb-4">
      <div className="relative flex min-h-[580px] w-full items-center overflow-hidden rounded-b-[14px] border-x border-b border-[#0B1D1E]/10 bg-[#0B2224] px-5 pt-24 pb-12 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:min-h-[640px] sm:rounded-b-[18px] sm:px-0 sm:pt-28 sm:pb-16 lg:min-h-[680px] lg:pt-32 lg:pb-20">
        <div className="mx-auto w-full max-w-[1400px] sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <div className="max-w-3xl">
            <motion.h1
              id="hero-heading"
              {...fadeUp(0)}
              className="text-balance text-[clamp(2rem,1.25rem+2.2vw,3.35rem)] font-medium leading-[0.9] tracking-[-0.03em] text-white"
            >
              <span className="block">Your dental studio,</span>
              <span className="mt-[-0.12em] block">
                <span className="font-cursive inline-block pr-1.5 text-[1.65em] font-normal leading-[0.6] text-[#8CE0DA]">
                  crafted
                </span>{" "}
                under one roof.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-7 max-w-[52ch] text-pretty text-[clamp(0.9375rem,0.9rem+0.2vw,1.025rem)] leading-[1.35] text-[#B7D0D1]"
            >
              Architectural design for clinic revamps, clinical equipment
              sourcing, complete rebranding, and bespoke websites — brought
              together by one dedicated studio.
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium tracking-[-0.01em] text-[#0B1D1E] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.35)] transition-colors duration-150 hover:bg-[#DCEFEF]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>

              <a
                href="#architecture"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-medium tracking-[-0.01em] text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/15"
              >
                <span>Explore disciplines</span>
              </a>
            </motion.div>

            <motion.dl
              {...fadeUp(0.24)}
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-6 sm:grid-cols-4"
            >
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="flex flex-col gap-1">
                  <dt className="flex items-center gap-2 text-xs font-medium text-white">
                    <span className="font-mono text-[11px] text-[#8CE0DA]">
                      {pillar.num}
                    </span>
                    <span>{pillar.title}</span>
                  </dt>
                  <dd className="text-xs leading-relaxed text-[#9EBAB9]">
                    {pillar.detail}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
