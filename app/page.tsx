import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WhyChoose from "@/components/sections/WhyChoose";
import Services from "@/components/sections/Services";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Process from "@/components/sections/Process";
import Booking from "@/components/sections/Booking";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="bg-[#0F0F0F] text-[#F8F6F3] overflow-hidden">
      <Header />
      <div className="flex flex-col gap-0">
        <Hero />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <WhyChoose />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <Services />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <BeforeAfter />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <Process />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <Booking />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <Testimonials />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <FAQ />
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <FinalCTA />
      </div>
      <Footer />
    </main>
  );
}
