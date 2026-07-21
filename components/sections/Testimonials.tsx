"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const testimonials = [
  {
    name: "Sophie L.",
    service: "Balayage Signature",
    text: "Une expérience incroyable du début à la fin. Melina a su exactement ce dont mes cheveux avaient besoin. Le balayage est d'un naturel époustouflant, la transition est parfaite. C'est la première fois que je sors d'un salon 100% satisfaite.",
  },
  {
    name: "Clara M.",
    service: "Coloration & Soin",
    text: "L'atelier est un véritable cocon de douceur. L'expertise est indéniable : mes cheveux étaient abîmés, et après le soin Olaplex couplé à ma nouvelle couleur, ils n'ont jamais été aussi brillants. Un immense merci !",
  },
  {
    name: "Juliette D.",
    service: "Ombré Hair",
    text: "Je cherchais une coloriste capable de réaliser un ombré hair fondu sans démarcation. Le résultat a dépassé mes attentes. On sent l'expérience et la passion. Je recommande les yeux fermés.",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#0F0F0F] relative overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background aesthetic glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#C8A96A]/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10 flex flex-col items-center justify-center">
        
        {/* Editorial Section Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center justify-center w-full mb-[64px]"
        >
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-[#C8A96A]/40" />
            <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter text-center">Avis Clients</span>
            <div className="h-px w-12 bg-[#C8A96A]/40" />
          </div>
        </motion.div>

        {/* Full-width Pull Quote Block */}
        <div className="w-full relative min-h-[380px] md:min-h-[280px] flex flex-col items-center justify-center">
          
          {/* Big Golden Quotation Mark */}
          <span className="font-playfair text-[12rem] text-[#C8A96A]/10 select-none leading-none absolute -top-20 left-1/2 -translate-x-1/2 pointer-events-none">
            “
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full text-center flex flex-col items-center justify-center relative z-10"
            >
              <blockquote className="font-playfair text-2xl md:text-3xl lg:text-4xl text-[#F8F6F3] leading-[1.6] mb-12 italic max-w-4xl tracking-wide">
                "{testimonials[currentIndex].text}"
              </blockquote>

              <div className="flex flex-col items-center justify-center gap-3">
                <span className="text-[#F8F6F3] text-sm md:text-base font-inter tracking-[0.15em] uppercase font-medium">
                  {testimonials[currentIndex].name}
                </span>
                <span className="text-[#C8A96A] text-[10px] font-inter uppercase tracking-[0.3em] font-light">
                  {testimonials[currentIndex].service}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls (Minimal circles) */}
          <div className="absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C8A96A] hover:border-[#C8A96A]/40 transition-colors shadow-lg"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
          
          <div className="absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C8A96A] hover:border-[#C8A96A]/40 transition-colors shadow-lg"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center justify-center gap-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all duration-500 rounded-full h-1.5 ${
                  i === currentIndex
                    ? "w-8 bg-[#C8A96A]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
