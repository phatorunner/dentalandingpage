import { Navbar } from "@/components/navbar";
import { BackButton } from "@/components/back-button";

const TEAM_MEMBERS = [
  {
    name: "Elena Vance",
    role: "Principal Dental Architect",
    bio: "Leads spatial clinic planning, regulatory zoning, and operatory flow across new builds and studio revamps.",
  },
  {
    name: "Marcus Lind",
    role: "Director of Interior Design",
    bio: "Designs patient waiting lounges, acoustic glazing, custom millwork, and warm clinical lighting.",
  },
  {
    name: "David Chen",
    role: "Construction & Equipment Lead",
    bio: "Oversees medical-grade MEP build-outs, radiation shielding, dental chairs, and CBCT commissioning.",
  },
  {
    name: "Sora Takahashi",
    role: "Brand & AI Web Director",
    bio: "Directs clinic identity systems, signage, and custom AI-powered patient booking websites.",
  },
] as const;

export default function TeamPage() {
  return (
    <div className="min-h-dvh w-full bg-[#F1FAF9] px-1 text-[#0B1D1E] sm:px-1.5">
      <Navbar />
      <main className="w-full pt-28 pb-20 sm:pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <BackButton />

          <div className="mt-8 max-w-xl">
            <p className="text-xs font-normal tracking-[0.02em] text-[#466163]">
              Our team
            </p>
            <h1 className="mt-1.5 text-balance text-[clamp(1.85rem,1.25rem+2vw,2.75rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#0B1D1E]">
              Architects builders and brand engineers in one studio
            </h1>
            <p className="mt-3 max-w-[52ch] text-pretty text-sm font-normal leading-[1.4] text-[#466163]">
              Every discipline sits at the same table so clinical equipment specs,
              interior finishes, and digital booking work together from day one.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="flex min-h-[340px] flex-col justify-end rounded-[12px] border border-[#0B1D1E]/10 bg-[#0B2224] p-5 text-white sm:min-h-[380px]"
              >
                <div>
                  <p className="text-xs font-normal text-[#8CE0DA]">
                    {member.role}
                  </p>
                  <h2 className="mt-1 text-base font-medium leading-[1.2] tracking-[-0.015em] text-white">
                    {member.name}
                  </h2>
                  <p className="mt-1.5 text-[13px] font-normal leading-[1.35] text-[#B7D0D1]">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
