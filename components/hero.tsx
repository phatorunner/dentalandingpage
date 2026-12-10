"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Grainient from "./Grainient";
import "./Grainient.css";
import "./hero-phone.css";
import { HeroSurveyWidget } from "./hero-survey-widget";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
  const [isEngaged, setIsEngaged] = useState(false);

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE_OUT },
        };

  return (
    <section aria-labelledby="hero-heading" className="pb-3 sm:pb-4">
      {/* Fixed hero height across all breakpoints — equal top/bottom resting padding */}
      <div className="relative flex h-[660px] w-full items-center overflow-hidden rounded-b-[14px] bg-[#0B2224] px-5 py-12 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:h-[710px] sm:rounded-b-[18px] sm:px-0 sm:py-14 lg:h-[740px]">
        <Grainient
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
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

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 text-center sm:px-6">
          <div className="mx-auto flex h-[500px] max-w-3xl flex-col justify-start pt-24 text-center sm:h-[520px] sm:pt-32">
            {/* Headline & subtext stay fixed in place and purely fade out */}
            <div
              className="transition-opacity duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
              style={{
                opacity: isEngaged ? 0 : 1,
                pointerEvents: isEngaged ? "none" : "auto",
              }}
              aria-hidden={isEngaged || undefined}
            >
              <motion.h1
                id="hero-heading"
                {...fadeUp(0)}
                className="mx-auto text-balance text-center text-[clamp(1.8rem,1.1rem+2vw,3.35rem)] font-medium leading-[0.9] tracking-[-0.03em] text-white"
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
                className="hero-subtitle mx-auto mt-6 mb-8 max-w-[52ch] text-pretty text-center text-[clamp(0.8125rem,0.8rem+0.5vw,1rem)] leading-[1.35] text-[#B7D0D1]"
              >
                Architectural design for clinic revamps, clinical equipment
                sourcing, complete rebranding, and bespoke websites — brought
                together by one dedicated studio.
              </motion.p>
            </div>

            {/* Widget glides smoothly upward with S-curve via GPU transform */}
            <div
              className={`hero-widget-slot w-full ${
                isEngaged ? "is-engaged" : ""
              }`}
            >
              <HeroSurveyWidget onActiveChange={setIsEngaged} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
