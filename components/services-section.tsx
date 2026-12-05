import Image from "next/image";
import Link from "next/link";
import { SERVICE_PAGES } from "@/lib/services";

export function ServicesSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="services-heading"
      className="w-full py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
        <div className="max-w-xl">
          <p className="text-xs font-normal tracking-[0.02em] text-[#466163]">
            What we do
          </p>
          <h2
            id="services-heading"
            className="mt-1.5 text-balance text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-medium leading-[0.96] tracking-[-0.03em] text-[#0B1D1E]"
          >
            Everything your dental studio needs under one roof
          </h2>
          <p className="mt-2.5 max-w-[50ch] text-pretty text-sm font-normal leading-[1.35] text-[#466163]">
            From spatial architecture and full clinical fit-out to brand identity
            and intelligent websites.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PAGES.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[12px] bg-[#0B2224] p-5 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A6468] sm:min-h-[420px] lg:min-h-[450px]"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-[filter] duration-300 group-hover:brightness-105"
              />

              {/* Subtle bottom progressive blur + clean dark scrim for text legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 backdrop-blur-[8px]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to top, black 0%, black 18%, transparent 44%)",
                  maskImage:
                    "linear-gradient(to top, black 0%, black 18%, transparent 44%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgb(8 20 22 / 0.88) 0%, rgb(8 20 22 / 0.42) 34%, transparent 62%)",
                }}
              />

              <div className="relative z-10">
                <h3 className="text-[20px] font-medium leading-[1.08] tracking-[-0.025em] text-white sm:text-[22px]">
                  <span className="block">{service.titleLine1}</span>
                  <span className="block">{service.titleLine2}</span>
                </h3>
                <p className="mt-1.5 text-[13px] font-normal leading-[1.35] text-white/75">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
