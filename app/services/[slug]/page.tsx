import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { BackButton } from "@/components/back-button";
import { SERVICE_PAGES } from "@/lib/services";

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PAGES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-dvh w-full bg-[#F1FAF9] px-1 text-[#0B1D1E] sm:px-1.5">
      <Navbar />
      <main className="w-full pt-28 pb-20 sm:pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
          <BackButton />

          <div className="mt-8 max-w-2xl">
            <h1 className="text-[clamp(2rem,1.25rem+2.2vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#0B1D1E]">
              {service.title}
            </h1>
            <p className="mt-4 text-base font-normal leading-[1.6] text-[#466163]">
              {service.description}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
