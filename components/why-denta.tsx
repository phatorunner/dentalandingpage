"use client";

import { useEffect, useState } from "react";

// 44px bars + 10px gap = 54px row step
const ROW_STEP = 54;

const MERGE_SEGMENTS = [
  { label: "Architecture", left: "0%", width: "32%", rowIndex: 0 },
  { label: "Equipment", left: "22%", width: "30%", rowIndex: 1 },
  { label: "Branding", left: "40%", width: "26%", rowIndex: 2 },
  { label: "Website", left: "52%", width: "24%", rowIndex: 3 },
] as const;

const GRID_TICKS = [
  { label: "Week 1", left: "0%" },
  { label: "Week 8", left: "25%" },
  { label: "Week 16", left: "50%" },
  { label: "Week 24", left: "75%" },
  { label: "Week 32", left: "100%" },
] as const;

const BENEFITS = [
  {
    title: "A single point of contact",
    detail: "One studio lead coordinates plans, trades, and suppliers.",
  },
  {
    title: "A faster opening date",
    detail: "Rough-ins, chairs, and permits move on one parallel schedule.",
  },
  {
    title: "One consistent identity",
    detail: "Cohesive design from the dental chairs to your website.",
  },
  {
    title: "Budget clarity from day one",
    detail: "Fixed scope and pricing with zero surprise handoff fees.",
  },
] as const;

type LoopStage = "staggered" | "aligned" | "merged" | "sweeping";

export function WhyDenta() {
  const [stage, setStage] = useState<LoopStage>("staggered");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setStage("sweeping"));
      return () => cancelAnimationFrame(id);
    }

    let timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      setStage("staggered");

      timers = [
        setTimeout(() => setStage("aligned"), 2200),
        setTimeout(() => setStage("merged"), 4600),
        setTimeout(() => setStage("sweeping"), 6400),
      ];
    };

    const init = requestAnimationFrame(runCycle);
    const interval = setInterval(runCycle, 10800);

    return () => {
      cancelAnimationFrame(init);
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, []);

  const isAligned =
    stage === "aligned" || stage === "merged" || stage === "sweeping";
  const isMerged = stage === "merged" || stage === "sweeping";
  const isSweeping = stage === "sweeping";

  const dentaStatus =
    stage === "staggered"
      ? "Four scopes brought into one studio."
      : stage === "aligned"
        ? "Specs, rough-ins, and brand locked in parallel."
        : stage === "merged"
          ? "Four disciplines collapsed onto one schedule."
          : "1 contract, 1 timeline, earlier opening day.";

  return (
    <section
      id="why-denta"
      aria-labelledby="why-denta-heading"
      className="w-full py-6 sm:py-8"
    >
      <div className="relative w-full overflow-hidden rounded-[14px] border border-[#0B1D1E]/10 bg-[#0B2224] px-5 py-16 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:rounded-[18px] sm:px-0 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          {/* Header */}
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#8CE0DA]">
              Why Denta
            </p>
            <h2
              id="why-denta-heading"
              className="mt-1.5 text-balance text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white"
            >
              Four vendors.{" "}
              <span className="font-cursive inline-block pr-1 text-[1.18em] font-normal leading-none text-[#8CE0DA]">
                One
              </span>{" "}
              timeline.
            </h2>
            <p className="mt-3 max-w-[52ch] text-pretty text-sm font-normal leading-[1.45] text-[#B7D0D1]">
              Every discipline runs on one plan, one team, and one opening date.
            </p>
          </div>

          {/* Timeline Collapse Comparison — standardized gap-5 */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:mt-12 lg:grid-cols-2">
            {/* Left — The usual way (uncropped video scaled to width, rounded corners) */}
            <div className="flex flex-col">
              <h3 className="text-base font-semibold tracking-[-0.015em] text-white">
                The usual way.
              </h3>

              <div className="mt-3 overflow-hidden rounded-[14px] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)]">
                <video
                  src="/videos/usual-way.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="block h-auto w-full"
                />
              </div>
            </div>

            {/* Right — With Denta */}
            <div className="flex flex-col">
              <h3 className="text-base font-semibold tracking-[-0.015em] text-[#8CE0DA]">
                With Denta.
              </h3>

              <div className="mt-3 flex flex-1 flex-col justify-between rounded-[14px] bg-white p-5 text-[#0B1D1E] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)] sm:p-6">
                {/* Time axis */}
                <div className="relative mb-3 flex items-center justify-between border-b border-[#0B1D1E]/10 pb-2 text-[11px] font-medium text-[#466163]/80">
                  {GRID_TICKS.map((tick) => (
                    <span key={tick.label}>{tick.label}</span>
                  ))}
                </div>

                {/* Plot area with faint vertical gridlines & earlier Opening day marker */}
                <div className="relative h-[206px] w-full">
                  {GRID_TICKS.map((tick) => (
                    <div
                      key={tick.label}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-px bg-[#0B1D1E]/[0.06]"
                      style={{ left: tick.left }}
                    />
                  ))}

                  {/* Clearly earlier Opening day marker */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 border-l border-dashed border-[#0A6468]/55"
                    style={{ left: "72%" }}
                  >
                    <span className="absolute -bottom-5 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.04em] text-[#0A6468]">
                      Opening day
                    </span>
                  </div>

                  {/* Four collapsing bars — start at identical 44px height & 54px row step */}
                  {MERGE_SEGMENTS.map((seg, idx) => (
                    <div
                      key={seg.label}
                      className="absolute flex h-11 items-center rounded-[8px] border border-[#0A6468]/25 bg-[#DCEFEF] px-3 transition-all duration-[1600ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                      style={{
                        top: isMerged ? "0px" : `${seg.rowIndex * ROW_STEP}px`,
                        left: isAligned ? "0%" : seg.left,
                        width: isAligned ? "72%" : seg.width,
                        opacity: isMerged ? 0 : 1,
                        transitionDelay: `${idx * 80}ms`,
                      }}
                    >
                      <span className="truncate text-[13px] font-medium text-[#0A6468]">
                        {seg.label}
                      </span>
                    </div>
                  ))}

                  {/* End state: same 44px height, same top: 0 position, 4 divided segments */}
                  <div
                    className="absolute top-0 left-0 grid h-11 w-[72%] grid-cols-4 divide-x divide-white/25 overflow-hidden rounded-[8px] bg-[#0A6468] text-white shadow-[0_10px_24px_-8px_rgba(10,100,104,0.45)] transition-all duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                    style={{
                      opacity: isMerged ? 1 : 0,
                      transform: isMerged ? "scale(1)" : "scale(0.96)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-[1600ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
                      style={{
                        transform: isSweeping
                          ? "translateX(360%)"
                          : "translateX(-140%)",
                      }}
                    />
                    <span className="relative z-10 flex items-center truncate px-2 text-[12px] font-medium sm:px-2.5 sm:text-[13px]">
                      Architecture
                    </span>
                    <span className="relative z-10 flex items-center truncate px-2 text-[12px] font-medium sm:px-2.5 sm:text-[13px]">
                      Equipment
                    </span>
                    <span className="relative z-10 flex items-center truncate px-2 text-[12px] font-medium sm:px-2.5 sm:text-[13px]">
                      Branding
                    </span>
                    <span className="relative z-10 flex items-center truncate px-2 text-[12px] font-medium sm:px-2.5 sm:text-[13px]">
                      Website
                    </span>
                  </div>

                  {/* Clear "One schedule" pill beside the merged bar */}
                  <div
                    className="absolute top-0 left-[74%] flex h-11 items-center transition-opacity duration-700"
                    style={{ opacity: isMerged ? 1 : 0 }}
                  >
                    <span className="rounded-[8px] bg-[#DCEFEF] px-2.5 py-1 text-xs font-semibold text-[#0A6468]">
                      One schedule
                    </span>
                  </div>
                </div>

                {/* Single status line inside card — no dot */}
                <p
                  key={dentaStatus}
                  className="mt-7 animate-in fade-in duration-700 text-[13px] font-bold tracking-[-0.01em] text-[#0A6468] sm:text-sm"
                >
                  {dentaStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Four concise points */}
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {BENEFITS.map((item) => (
              <div key={item.title} className="flex flex-col gap-1">
                <dt className="text-sm font-medium tracking-[-0.01em] text-white">
                  {item.title}
                </dt>
                <dd className="text-xs font-normal leading-[1.45] text-[#9EBAB9]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
