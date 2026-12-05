import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { EquipmentMarquee } from "@/components/equipment-marquee";
import { ServicesSection } from "@/components/services-section";
import { WhyDenta } from "@/components/why-denta";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-dvh w-full bg-[#F1FAF9] px-1 text-[#0B1D1E] sm:px-1.5">
      <Navbar />
      <main className="w-full">
        <Hero />
        <EquipmentMarquee />
        <ServicesSection />
        <WhyDenta />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
