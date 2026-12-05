"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

export function CtaSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const buildWhatsAppHref = () => {
    const parts = [
      "Hi Denta, I'd like to speak with a partner about a dental clinic project.",
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      city.trim() ? `City: ${city.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/442079460192?text=${encodeURIComponent(
      parts.join("\n")
    )}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — Editorial Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#0A6468]">
              Start a conversation
            </p>
            <h2
              id="cta-heading"
              className="mt-2 text-balance text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#0B1D1E]"
            >
              Let&apos;s plan your{" "}
              <span className="font-cursive inline-block pr-1 text-[1.68em] font-normal leading-[0.65] text-[#0A6468]">
                clinic
              </span>
            </h2>
            <p className="mt-4 max-w-[42ch] text-pretty text-[15px] font-normal leading-[1.55] text-[#466163]">
              Speak directly with a partner who understands dental floor plans,
              CQC compliance, and fixed opening dates.
            </p>

            <div className="mt-8 flex flex-col gap-1 text-xs text-[#466163]">
              <span className="font-medium text-[#0B1D1E]">
                Direct studio line
              </span>
              <span>Mon–Fri · 08:30–18:00 GMT · +44 20 7946 0192</span>
            </div>
          </div>

          {/* Right — 3-field Open Canvas Form & Direct Actions */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cta-name"
                  className="text-xs font-medium text-[#0B1D1E]"
                >
                  Your name
                </label>
                <input
                  id="cta-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Oliver Bennett"
                  autoComplete="name"
                  className="w-full rounded-[10px] border border-[#0B1D1E]/10 bg-white px-4 py-3 text-sm text-[#0B1D1E] placeholder:text-[#466163]/55 transition-colors duration-150 focus:border-[#0A6468] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cta-phone"
                  className="text-xs font-medium text-[#0B1D1E]"
                >
                  Phone number
                </label>
                <input
                  id="cta-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7700 900123"
                  autoComplete="tel"
                  className="w-full rounded-[10px] border border-[#0B1D1E]/10 bg-white px-4 py-3 text-sm text-[#0B1D1E] placeholder:text-[#466163]/55 transition-colors duration-150 focus:border-[#0A6468] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cta-city"
                  className="text-xs font-medium text-[#0B1D1E]"
                >
                  City
                </label>
                <input
                  id="cta-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Manchester"
                  autoComplete="address-level2"
                  className="w-full rounded-[10px] border border-[#0B1D1E]/10 bg-white px-4 py-3 text-sm text-[#0B1D1E] placeholder:text-[#466163]/55 transition-colors duration-150 focus:border-[#0A6468] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="tel:+442079460192"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#0B2224] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0A6468]"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>Call now</span>
              </a>

              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[#0B1D1E]/12 bg-white px-6 py-3 text-sm font-medium text-[#0B1D1E] transition-colors duration-150 hover:border-[#0A6468]/40 hover:bg-[#DCEFEF]/60"
              >
                <MessageCircle
                  className="size-4 text-[#0A6468]"
                  aria-hidden="true"
                />
                <span>Drop a WhatsApp</span>
                <ArrowUpRight
                  className="size-3.5 text-[#466163]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
