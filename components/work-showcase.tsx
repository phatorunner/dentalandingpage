import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Alderbrook Dental Studio",
    location: "Cheshire · 2,800 sq ft",
    summary:
      "Heritage storefront conversion with six operatories, central sterilization, and acoustic waiting lounge.",
    scope: ["Architecture", "Construction", "Equipment", "Branding"],
    timeline: "18 weeks",
  },
  {
    title: "Northgate Orthodontics",
    location: "Manchester · 2,150 sq ft",
    summary:
      "Phased weekend refurbishment completed without closing the clinic, paired with a custom booking site.",
    scope: ["Interior Design", "Equipments", "AI Website"],
    timeline: "14 weeks",
  },
  {
    title: "Clifton House Dental",
    location: "Bristol · 3,400 sq ft",
    summary:
      "Dedicated surgical and implant suite with CBCT shielding, bespoke millwork, and full studio rebrand.",
    scope: ["Architecture", "Construction", "Branding", "AI Web"],
    timeline: "20 weeks",
  },
] as const;

export function WorkShowcase() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="w-full py-6 sm:py-8"
    >
      <div className="w-full rounded-[14px] border border-[#0B1D1E]/10 bg-[#0B2224] px-5 py-16 text-white shadow-[0_10px_28px_-14px_rgba(11,34,36,0.16)] sm:rounded-[18px] sm:px-0 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1400px] sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#8CE0DA]">
                Selected work
              </p>
              <h2
                id="work-heading"
                className="mt-1.5 text-balance text-[clamp(2rem,1.25rem+2.2vw,3.15rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white"
              >
                Clinics{" "}
                <span className="font-cursive inline-block pr-1 text-[1.52em] font-normal leading-[0.65] text-[#8CE0DA]">
                  built
                </span>{" "}
                to set the standard
              </h2>
            </div>

            <p className="max-w-[40ch] text-pretty text-sm font-normal leading-[1.45] text-[#B7D0D1] lg:text-right">
              Recent architectural revamps, clinical fit-outs, and complete
              rebrands across the UK.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#0F2C2E]"
              >
                {/* Photo-ready 16:10 showcase frame */}
                <div className="relative flex aspect-[16/10] w-full items-end justify-between border-b border-white/10 bg-[#081A1C] p-5">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[#8CE0DA]/75">
                    0{idx + 1} · {project.timeline}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-normal text-[#8CE0DA]">
                    {project.location}
                  </p>
                  <h3 className="mt-1.5 text-lg font-medium leading-[1.2] tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-normal leading-[1.45] text-[#B7D0D1]">
                    {project.summary}
                  </p>

                  <ul
                    aria-label={`${project.title} scope`}
                    className="mt-auto flex flex-wrap gap-1.5 pt-5"
                  >
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#E6F4F3]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
