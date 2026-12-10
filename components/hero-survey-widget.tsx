"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";

interface AreaOption {
  label: string;
  postcode: string;
  keywords: string[];
}

const COVERED_AREAS: AreaOption[] = [
  { label: "London", postcode: "SW1 · W1 · E1 · NW1", keywords: ["london", "sw1", "w1", "e1", "nw1", "ec", "wc", "se1"] },
  { label: "Manchester", postcode: "M1 · M2 · M20", keywords: ["manchester", "m1", "m2", "m20", "salford", "trafford"] },
  { label: "Cheshire", postcode: "WA · SK · CH", keywords: ["cheshire", "wa", "sk", "ch", "alderley", "knutsford"] },
  { label: "Birmingham", postcode: "B1 · B15", keywords: ["birmingham", "b1", "b15", "edgbaston", "solihull"] },
  { label: "Bristol", postcode: "BS1 · BS8", keywords: ["bristol", "bs1", "bs8", "clifton"] },
  { label: "Leeds", postcode: "LS1 · LS6", keywords: ["leeds", "ls1", "ls6", "yorkshire"] },
  { label: "Edinburgh", postcode: "EH1 · EH3", keywords: ["edinburgh", "eh1", "eh3"] },
  { label: "Surrey", postcode: "GU1 · KT", keywords: ["surrey", "gu1", "kt", "guildford", "kingston"] },
  { label: "Oxford", postcode: "OX1 · OX2", keywords: ["oxford", "ox1", "ox2"] },
  { label: "Cambridge", postcode: "CB1 · CB2", keywords: ["cambridge", "cb1", "cb2"] },
  { label: "Liverpool", postcode: "L1 · L18", keywords: ["liverpool", "l1", "l18"] },
  { label: "Brighton", postcode: "BN1 · BN2", keywords: ["brighton", "bn1", "bn2", "sussex"] },
];

const SERVICE_OPTIONS = [
  "Architecture & Interior Design",
  "Construction & Equipments",
  "Studio Branding",
  "Websites & Marketing Powered by AI",
  "Full Turnkey Clinic",
] as const;

const TIME_SLOTS = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] as const;

// Smooth S-curve easing
const EASE_S = [0.65, 0, 0.35, 1] as const;

type Step = 0 | 1 | 2 | 3 | 4 | 5;

interface DaySlot {
  id: string;
  dayName: string;
  dateLabel: string;
}

function getNextSevenDays(): DaySlot[] {
  const days: DaySlot[] = [];
  const base = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      id: d.toISOString().slice(0, 10),
      dayName: d.toLocaleDateString("en-GB", { weekday: "short" }),
      dateLabel: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    });
  }
  return days;
}

function matchCoveredArea(input: string): AreaOption | null {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  return (
    COVERED_AREAS.find(
      (area) =>
        area.label.toLowerCase() === q ||
        area.keywords.some((kw) => q.includes(kw) || kw.startsWith(q))
    ) ?? null
  );
}

export function HeroSurveyWidget({
  onActiveChange,
}: {
  onActiveChange?: (active: boolean) => void;
}) {
  const prefersReduced = useReducedMotion();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>(0);
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeOptionIdx, setActiveOptionIdx] = useState(-1);

  const [checkedArea, setCheckedArea] = useState("");
  const [isCovered, setIsCovered] = useState(true);
  const [areaError, setAreaError] = useState("");

  // Uncovered waitlist
  const [waitlistContact, setWaitlistContact] = useState("");
  const [waitlistError, setWaitlistError] = useState("");
  const [waitlistSaved, setWaitlistSaved] = useState(false);

  // Step 2: Needs
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [needsError, setNeedsError] = useState("");

  // Step 3: Date & Time
  const [days, setDays] = useState<DaySlot[]>([]);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState<string>("10:00");
  const [slotError, setSlotError] = useState("");

  // Step 4: Name & Phone
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [contactError, setContactError] = useState("");

  const isEngaged = step > 0 || query.trim().length > 0;

  useEffect(() => {
    onActiveChange?.(isEngaged);
  }, [isEngaged, onActiveChange]);

  useEffect(() => {
    if (step !== 1 || !isCovered) return;
    const timer = setTimeout(() => {
      setStep(2);
    }, 1850);
    return () => clearTimeout(timer);
  }, [step, isCovered]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const nextDays = getNextSevenDays();
      setDays(nextDays);
      if (nextDays[0]) {
        setSelectedDay(nextDays[0].id);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COVERED_AREAS.filter(
      (area) =>
        area.label.toLowerCase().includes(q) ||
        area.postcode.toLowerCase().includes(q) ||
        area.keywords.some((kw) => kw.includes(q))
    ).slice(0, 5);
  }, [query]);

  const handleCheckArea = (overrideLabel?: string) => {
    const raw = (overrideLabel ?? query).trim();
    if (!raw) {
      setAreaError("Enter your postcode to check coverage.");
      inputRef.current?.focus();
      return;
    }

    const match = matchCoveredArea(raw);
    setAreaError("");
    setDropdownOpen(false);
    setActiveOptionIdx(-1);
    setWaitlistSaved(false);
    setWaitlistError("");

    if (match) {
      setCheckedArea(match.label);
      setIsCovered(true);
    } else {
      setCheckedArea(raw);
      setIsCovered(false);
    }
    setStep(1);
  };

  const handleWaitlistSubmit = () => {
    const val = waitlistContact.trim();
    if (!val || val.length < 5) {
      setWaitlistError("Please enter a valid email or phone number.");
      return;
    }
    setWaitlistError("");
    setWaitlistSaved(true);
  };

  const toggleNeed = (option: string) => {
    setNeedsError("");
    setSelectedNeeds((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleNeedsContinue = () => {
    if (selectedNeeds.length === 0) {
      setNeedsError("Select at least one discipline to continue.");
      return;
    }
    setNeedsError("");
    setStep(3);
  };

  const handleSlotContinue = () => {
    if (!selectedDay || !selectedTime) {
      setSlotError("Pick a preferred date and time slot.");
      return;
    }
    setSlotError("");
    setStep(4);
  };

  const handleBookingSubmit = () => {
    if (fullName.trim().length < 2) {
      setContactError("Enter your name so we know who to ask for.");
      return;
    }
    if (phone.trim().length < 7) {
      setContactError("Enter a valid UK phone number.");
      return;
    }
    setContactError("");
    setStep(5);
  };

  const handleReset = () => {
    setStep(0);
    setQuery("");
    setDropdownOpen(false);
    setCheckedArea("");
    setSelectedNeeds([]);
    setFullName("");
    setPhone("");
    setWaitlistContact("");
    setWaitlistSaved(false);
    setAreaError("");
    setNeedsError("");
    setSlotError("");
    setContactError("");
  };

  const handleBack = () => {
    const next = step === 2 && isCovered ? 0 : ((step - 1) as Step);
    setStep(next);
    if (next === 0) {
      setQuery("");
      setDropdownOpen(false);
    }
  };

  const selectedDayObj = days.find((d) => d.id === selectedDay);

  const stepMotion = prefersReduced
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.42, ease: EASE_S },
      };

  return (
    <div className="mx-auto w-full max-w-[600px] text-left">
      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div key="step-0" {...stepMotion} className="relative">
            {/* AI-chat-style prompt bar */}
            <div className="flex flex-col gap-2 rounded-[20px] bg-white/[0.1] p-1.5 backdrop-blur-xl transition-colors duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-white/[0.13] focus-within:bg-white/[0.14] sm:flex-row sm:items-center sm:rounded-full sm:p-1.5">
              <div className="flex flex-1 items-center gap-2.5 pl-3 pr-2">
                <MapPin
                  className="size-4.5 shrink-0 text-[#8CE0DA]"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-label="Enter your postcode"
                  aria-expanded={dropdownOpen && suggestions.length > 0}
                  aria-controls={listboxId}
                  aria-activedescendant={
                    activeOptionIdx >= 0
                      ? `${listboxId}-opt-${activeOptionIdx}`
                      : undefined
                  }
                  value={query}
                  onFocus={() => {
                    if (query.trim().length > 0) {
                      setDropdownOpen(true);
                    }
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      setDropdownOpen(false);
                    }, 150);
                  }}
                  onChange={(e) => {
                    const next = e.target.value;
                    setQuery(next);
                    setAreaError("");
                    setDropdownOpen(next.trim().length > 0);
                    setActiveOptionIdx(-1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" && suggestions.length > 0) {
                      e.preventDefault();
                      setDropdownOpen(true);
                      setActiveOptionIdx((prev) =>
                        prev < suggestions.length - 1 ? prev + 1 : 0
                      );
                    } else if (e.key === "ArrowUp" && suggestions.length > 0) {
                      e.preventDefault();
                      setActiveOptionIdx((prev) =>
                        prev > 0 ? prev - 1 : suggestions.length - 1
                      );
                    } else if (e.key === "Enter") {
                      e.preventDefault();
                      if (
                        dropdownOpen &&
                        activeOptionIdx >= 0 &&
                        suggestions[activeOptionIdx]
                      ) {
                        const chosen = suggestions[activeOptionIdx].label;
                        setQuery(chosen);
                        handleCheckArea(chosen);
                      } else {
                        handleCheckArea();
                      }
                    } else if (e.key === "Escape") {
                      setDropdownOpen(false);
                    }
                  }}
                  placeholder="Enter your postcode (e.g. M1, SW1)"
                  className="min-h-[44px] w-full bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none focus-visible:outline-none"
                />
              </div>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleCheckArea()}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-white px-5 text-sm font-medium tracking-[-0.01em] text-[#0B1D1E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#DCEFEF] active:scale-[0.97] sm:rounded-full"
              >
                Check my area
              </button>
            </div>

            {areaError && (
              <p
                role="alert"
                className="mt-2.5 text-center text-xs font-medium text-amber-200"
              >
                {areaError}
              </p>
            )}

            {/* Origin-aware autocomplete dropdown — only appears while typing, no native scrollbar */}
            <AnimatePresence>
              {dropdownOpen && suggestions.length > 0 && (
                <motion.ul
                  id={listboxId}
                  role="listbox"
                  style={{
                    transformOrigin: "top center",
                    scrollbarWidth: "none",
                  }}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4, scale: 0.97 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4, scale: 0.97 }
                  }
                  transition={{ duration: 0.22, ease: EASE_S }}
                  className="absolute left-0 right-0 z-30 mt-2 max-h-56 overflow-y-auto rounded-2xl bg-[#0B2224]/95 p-1.5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55)] backdrop-blur-xl [&::-webkit-scrollbar]:hidden"
                >
                  {suggestions.map((area, idx) => {
                    const isActive = idx === activeOptionIdx;
                    return (
                      <li
                        key={area.label}
                        id={`${listboxId}-opt-${idx}`}
                        role="option"
                        aria-selected={isActive}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setQuery(area.label);
                          handleCheckArea(area.label);
                        }}
                        onMouseEnter={() => setActiveOptionIdx(idx)}
                        className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-100 ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "text-white/85 hover:bg-white/10"
                        }`}
                      >
                        <span className="font-medium">{area.label}</span>
                        <span className="font-mono text-[11px] text-white/50">
                          {area.postcode}
                        </span>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Container-free steps directly on the hero canvas — top-locked height so title never jumps */
          <motion.div
            key={`step-${step}`}
            {...stepMotion}
            className="w-full"
          >
            {/* Clean 3-segment progress bar shown only on Steps 2, 3, and 4 */}
            {step >= 2 && step <= 4 && (
              <div className="mb-7 grid grid-cols-3 gap-2" aria-hidden="true">
                {[2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-[2px] w-full overflow-hidden rounded-full bg-white/15"
                  >
                    <div
                      className="h-full w-full origin-left rounded-full bg-[#8CE0DA] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
                      style={{
                        transform: n <= step ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Step 1: Coverage result — centered vertically & horizontally in the hero */}
            {step === 1 && (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center sm:min-h-[340px]">
                {isCovered ? (
                  <div>
                    <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                      Yes, we cover {checkedArea}
                    </h2>
                    <p className="mx-auto mt-2.5 max-w-[44ch] text-sm leading-[1.5] text-[#B7D0D1]">
                      Our architectural, build, and dental equipment teams are
                      active across {checkedArea}.
                    </p>
                  </div>
                ) : (
                  <div className="w-full max-w-md">
                    <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                      Sorry, we don&apos;t cover {checkedArea} yet
                    </h2>
                    <p className="mx-auto mt-2.5 max-w-[44ch] text-sm leading-[1.5] text-[#B7D0D1]">
                      Leave your email or phone and we&apos;ll reach out as soon
                      as our studio opens coverage in your area.
                    </p>

                    {waitlistSaved ? (
                      <p className="mt-5 text-sm text-emerald-300">
                        Noted — we&apos;ll notify{" "}
                        <span className="font-medium text-white">
                          {waitlistContact}
                        </span>{" "}
                        when we launch in {checkedArea}.
                      </p>
                    ) : (
                      <div className="mx-auto mt-6 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={waitlistContact}
                          onChange={(e) => {
                            setWaitlistContact(e.target.value);
                            setWaitlistError("");
                          }}
                          placeholder="Email or UK phone number"
                          aria-label="Email or phone number for expansion updates"
                          className="min-h-[44px] flex-1 rounded-full bg-white/[0.1] px-4 text-sm text-white placeholder:text-white/55 focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleWaitlistSubmit}
                          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-[#0B1D1E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#DCEFEF] active:scale-[0.97]"
                        >
                          Notify me
                        </button>
                      </div>
                    )}

                    {waitlistError && (
                      <p role="alert" className="mt-2 text-xs text-amber-200">
                        {waitlistError}
                      </p>
                    )}

                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[#9EBAB9] transition-colors duration-150 hover:text-white active:scale-[0.97]"
                      >
                        Check another area
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: What do you need? */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                  What do you need?
                </h2>
                <p className="mt-1.5 text-sm text-[#9EBAB9]">
                  Select all disciplines you want covered in {checkedArea}.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = selectedNeeds.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleNeed(option)}
                        className={`flex min-h-[46px] cursor-pointer items-center rounded-xl px-4 py-2.5 text-left text-[13px] font-medium transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                          active
                            ? "bg-[#8CE0DA] text-[#0B2224]"
                            : "bg-white/[0.08] text-[#E6F4F3] hover:bg-white/[0.13]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {needsError && (
                  <p role="alert" className="mt-2.5 text-xs text-amber-200">
                    {needsError}
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[#9EBAB9] transition-colors duration-150 hover:text-white active:scale-[0.97]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNeedsContinue}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#0B1D1E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#DCEFEF] active:scale-[0.97]"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Pick date & time slot */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                  Grab your free survey &amp; quote
                </h2>
                <p className="mt-1.5 text-sm leading-[1.45] text-[#B7D0D1]">
                  Pick a quick 15-minute slot for a site walk-through and
                  itemized quote for your {checkedArea} clinic.
                </p>

                <div className="mt-5">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.06em] text-[#9EBAB9]">
                    Select a day
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                    {days.map((d) => {
                      const active = selectedDay === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setSelectedDay(d.id);
                            setSlotError("");
                          }}
                          className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-xl px-1.5 py-1.5 text-center transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${
                            active
                              ? "bg-[#8CE0DA] text-[#0B2224]"
                              : "bg-white/[0.08] text-white/85 hover:bg-white/[0.13]"
                          }`}
                        >
                          <span className="text-[10px] font-medium uppercase opacity-75">
                            {d.dayName}
                          </span>
                          <span className="text-xs font-semibold">
                            {d.dateLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.06em] text-[#9EBAB9]">
                    Select a time
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setSelectedTime(slot);
                            setSlotError("");
                          }}
                          className={`min-h-[44px] cursor-pointer rounded-xl text-xs font-medium transition-[transform,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${
                            active
                              ? "bg-[#8CE0DA] text-[#0B2224]"
                              : "bg-white/[0.08] text-white/85 hover:bg-white/[0.13]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {slotError && (
                  <p role="alert" className="mt-2.5 text-xs text-amber-200">
                    {slotError}
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[#9EBAB9] transition-colors duration-150 hover:text-white active:scale-[0.97]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSlotContinue}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#0B1D1E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#DCEFEF] active:scale-[0.97]"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Name & Phone */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                  Where should we call you?
                </h2>
                <p className="mt-1.5 text-sm text-[#B7D0D1]">
                  {selectedDayObj
                    ? `${selectedDayObj.dayName} ${selectedDayObj.dateLabel} at ${selectedTime}`
                    : selectedTime}{" "}
                  &middot; {checkedArea}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setContactError("");
                    }}
                    placeholder="Your name"
                    aria-label="Your name"
                    autoComplete="name"
                    className="min-h-[46px] w-full rounded-xl bg-white/[0.1] px-4 text-sm text-white placeholder:text-white/55 focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setContactError("");
                    }}
                    placeholder="UK phone number"
                    aria-label="Phone number"
                    autoComplete="tel"
                    className="min-h-[46px] w-full rounded-xl bg-white/[0.1] px-4 text-sm text-white placeholder:text-white/55 focus:bg-white/[0.14] focus:outline-none focus-visible:outline-none"
                  />
                </div>

                {contactError && (
                  <p role="alert" className="mt-2.5 text-xs text-amber-200">
                    {contactError}
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[#9EBAB9] transition-colors duration-150 hover:text-white active:scale-[0.97]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleBookingSubmit}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#0B1D1E] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#DCEFEF] active:scale-[0.97]"
                  >
                    Book free survey
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Confirmation */}
            {step === 5 && (
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className="size-2.5 shrink-0 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                    Survey call booked, {fullName.trim().split(" ")[0]}
                  </h2>
                </div>
                <p className="mt-2 text-sm text-[#B7D0D1]">
                  We&apos;ll call you on {phone} at your chosen slot.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-white/55">Area</dt>
                    <dd className="mt-1 font-medium text-white">
                      {checkedArea}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/55">Call slot</dt>
                    <dd className="mt-1 font-medium text-white">
                      {selectedDayObj
                        ? `${selectedDayObj.dayName} ${selectedDayObj.dateLabel} · ${selectedTime}`
                        : selectedTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/55">Scope</dt>
                    <dd className="mt-1 font-medium text-white">
                      {selectedNeeds.join(", ")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-xs font-medium text-[#8CE0DA] underline underline-offset-4 hover:text-white"
                  >
                    Start another check
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
