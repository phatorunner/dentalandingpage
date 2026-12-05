const TESTIMONIALS = [
  {
    quote:
      "Having the architect, builder, and equipment team working off the same drawings saved us at least two months. Every plumbing stub-out matched our chairs on the first try.",
    name: "Dr. Samuel Mercer, BDS",
    clinic: "Alderbrook Dental Studio · Cheshire",
  },
  {
    quote:
      "I didn't want to spend evenings managing subcontractors while seeing patients. Denta handled planning, millwork, our rebrand, and the website on one weekly call.",
    name: "Dr. Claire Lindqvist, BDS",
    clinic: "Northgate Orthodontics · Manchester",
  },
  {
    quote:
      "From CQC sterilization zoning to the custom reception desk and new booking site, everything arrived as one cohesive studio.",
    name: "Dr. Priya Patel, BDS",
    clinic: "Clifton House Dental · Bristol",
  },
  {
    quote:
      "Our patients notice the calm lighting and acoustics the moment they walk in. It feels like a boutique hotel rather than a clinical waiting room.",
    name: "Dr. Thomas Gallagher, BDS",
    clinic: "Harbourside Implant Centre · Edinburgh",
  },
  {
    quote:
      "Switching from three separate agencies to Denta cut our refurbishment timeline in half and kept our budget predictable from day one.",
    name: "Dr. Hannah Brooks, BDS",
    clinic: "Meadows Dental Practice · Surrey",
  },
] as const;

function TestimonialCard({
  item,
}: {
  item: (typeof TESTIMONIALS)[number];
}) {
  return (
    <blockquote className="flex w-[330px] shrink-0 flex-col justify-between gap-6 rounded-[16px] bg-white p-7 shadow-[0_10px_30px_-14px_rgba(11,29,30,0.09)] sm:w-[400px] sm:p-8">
      <p className="text-[15px] font-normal leading-[1.55] tracking-[-0.01em] text-[#0B1D1E]">
        “{item.quote}”
      </p>
      <footer className="flex flex-col gap-0.5">
        <strong className="text-sm font-medium text-[#0B1D1E]">
          {item.name}
        </strong>
        <span className="text-xs text-[#466163]">{item.clinic}</span>
      </footer>
    </blockquote>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#0A6468]">
            Practice owners
          </p>
          <h2
            id="testimonials-heading"
            className="mt-1.5 text-balance text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-medium leading-[0.88] tracking-[-0.03em] text-[#0B1D1E]"
          >
            Trusted by clinicians who{" "}
            <span className="font-cursive inline-block pr-1 text-[1.68em] font-normal leading-[0.42] text-[#0A6468]">
              value
            </span>{" "}
            predictability
          </h2>
        </div>

        <div className="denta-marquee-viewport mt-8 overflow-hidden py-2">
          <div className="denta-marquee-track denta-marquee-slow items-stretch">
            <div className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5">
              {TESTIMONIALS.map((item) => (
                <TestimonialCard key={item.name} item={item} />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="denta-marquee-duplicate flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              {TESTIMONIALS.map((item) => (
                <TestimonialCard key={`${item.name}-dup`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
