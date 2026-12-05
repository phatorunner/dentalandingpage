import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { EquipmentMarquee } from "@/components/equipment-marquee";
import { ServicesSection } from "@/components/services-section";
import { WhyDenta } from "@/components/why-denta";
import { TestimonialsSection } from "@/components/testimonials-section";
import { WorkShowcase } from "@/components/work-showcase";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div
      className="min-h-dvh w-full bg-[#F1FAF9] px-1 text-[#0B1D1E] sm:px-1.5"
      style={{
        backgroundImage:
          "radial-gradient(rgb(11 29 30 / 0.11) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <Navbar />
      <main className="w-full">
        <Hero />
        <EquipmentMarquee />
        <ServicesSection />
        <WhyDenta />
        <TestimonialsSection />
        <WorkShowcase />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
