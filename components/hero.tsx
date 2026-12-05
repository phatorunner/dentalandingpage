"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Grainient from "./Grainient";
import "./Grainient.css";
import "./hero-phone.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_GRADIENT = {
  colors: [
    "#0B1D1E",
    "#0B2324",
    "#0B2A2C",
    "#0B3133",
    "#0F4849",
    "#155F5F",
    "#27A09B",
    "#8CE0DA",
  ],
  angle: 110,
  flow: 0.55,
  silk: 0.15,
  softness: 1,
  grainAmount: 0.04,
  grainSize: 1.3,
} as const;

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
      <div className="relative flex min-h-[696px] w-full items-center overflow-hidden rounded-b-[14px] bg-[#0B2224] px-5 pt-20 pb-12 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:min-h-[768px] sm:rounded-b-[18px] sm:px-0 sm:pt-28 sm:pb-16 lg:min-h-[816px] lg:pt-32 lg:pb-20">
        <Grainient
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          colors={[...HERO_GRADIENT.colors]}
          angle={HERO_GRADIENT.angle}
          flow={HERO_GRADIENT.flow}
          silk={HERO_GRADIENT.silk}
          softness={HERO_GRADIENT.softness}
          grainAmount={HERO_GRADIENT.grainAmount}
          grainSize={HERO_GRADIENT.grainSize}
          speed={prefersReduced ? 0 : 1}
          interactive={!prefersReduced}
          style={{ position: "absolute", inset: 0, zIndex: 0 }}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 text-center sm:px-0 sm:pl-7 sm:pr-3 sm:text-left xl:pl-10 xl:pr-6">
          <div className="max-w-3xl">
            <motion.h1
              id="hero-heading"
              {...fadeUp(0)}
              className="text-balance text-[clamp(1.8rem,1.1rem+2vw,3.35rem)] font-medium leading-[0.9] tracking-[-0.03em] text-white"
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
              className="hero-subtitle mt-6 mx-auto max-w-[52ch] text-pretty text-[clamp(0.8125rem,0.8rem+0.5vw,1rem)] leading-[1.35] text-[#B7D0D1] sm:mx-0"
            >
              Architectural design for clinic revamps, clinical equipment
              sourcing, complete rebranding, and bespoke websites — brought
              together by one dedicated studio.
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start"
            >
              <a
                href="#contact"
                className="hero-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium tracking-[-0.01em] text-[#0B1D1E] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.35)] transition-colors duration-150 hover:bg-[#DCEFEF]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>

              <a
                href="#architecture"
                className="hero-btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-medium tracking-[-0.01em] text-white backdrop-blur-md transition-colors duration-150 hover:bg-white/15"
              >
                <span>Explore disciplines</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
