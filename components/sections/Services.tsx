"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Wand2, Palette, Droplets, Leaf, Star, MessageCircle, Clock, ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const services = [
  {
    icon: Wand2,
    title: "Balayage",
    description: "Technique signature pour un effet naturel et lumineux. Illumine votre chevelure avec des reflets soleil.",
    duration: "3h – 4h",
    price: "à partir de 180€",
  },
  {
    icon: Palette,
    title: "Coloration",
    description: "Colorations sublimes et durables. Couverture parfaite des cheveux blancs avec des nuances sur mesure.",
    duration: "2h – 3h",
    price: "à partir de 120€",
  },
  {
    icon: Droplets,
    title: "Ombré Hair",
    description: "Un dégradé chromique de toute beauté. Transition douce du plus foncé vers le plus clair.",
    duration: "3h – 4h30",
    price: "à partir de 160€",
  },
  {
    icon: Leaf,
    title: "Soin Capillaire",
    description: "Soins régénérants à l'Olaplex. Restructure et fortifie votre chevelure en profondeur.",
    duration: "1h – 2h",
    price: "à partir de 60€",
  },
  {
    icon: Star,
    title: "Gloss & Brillance",
    description: "Révèle l'éclat de vos cheveux. Traitement lissant et sublimant pour une brillance miroir.",
    duration: "45min – 1h",
    price: "à partir de 45€",
  },
  {
    icon: MessageCircle,
    title: "Consultation",
    description: "Bilan capillaire complet et personnalisé. Diagnostic de vos cheveux et recommandations expertes.",
    duration: "30 min",
    price: "Offerte",
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToBooking = () =>
    document.querySelector("#rendez-vous")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={ref} id="services" className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#121212] relative overflow-hidden">
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Section Header (5 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-[120px]">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col items-start text-left w-full"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
                <div className="h-px w-12 bg-[#C8A96A]/40" />
                <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter">
                  Nos prestations
                </span>
              </motion.div>
              
              <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(2.5rem,5vw,4rem)] text-[#F8F6F3] tracking-tight leading-[1.1] mb-10">
                Nos services <br />
                <span className="italic text-[#C8A96A]">exclusifs</span>
              </motion.h2>
              
              <motion.p variants={fadeUp} className="text-[#E8DCC8]/60 text-base font-inter leading-[1.8] max-w-[340px] mb-10">
                Des prestations d'exception conçues pour révéler l'éclat de vos cheveux grâce à notre savoir-faire unique et nos marques de prestige.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Clean Minimalist Table List (8 cols) */}
          <div className="lg:col-span-8 w-full">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col divide-y divide-white/[0.06] border-t border-b border-white/[0.06]"
            >
              {services.map(({ icon: Icon, title, description, duration, price }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  onClick={scrollToBooking}
                  className="group relative py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer transition-colors duration-500 hover:bg-white/[0.015] px-6 rounded-xl"
                >
                  {/* Left Side: Number, Icon, Title, Description */}
                  <div className="flex items-start gap-6 md:gap-8 flex-grow">
                    <span className="font-playfair text-xl text-[#C8A96A]/40 group-hover:text-[#C8A96A] transition-colors duration-300 mt-1 select-none">
                      0{i + 1}
                    </span>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-[#C8A96A]/60 group-hover:text-[#C8A96A] transition-colors duration-300" strokeWidth={1.5} />
                        <h3 className="font-playfair text-xl md:text-2xl text-[#F8F6F3] group-hover:text-[#E8DCC8] transition-colors duration-300">
                          {title}
                        </h3>
                      </div>
                      <p className="text-[#E8DCC8]/50 text-xs md:text-sm font-inter leading-[1.6] max-w-[480px]">
                        {description}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Duration, Price, Arrow CTA */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 border-t border-white/[0.04] md:border-none pt-4 md:pt-0">
                    <div className="flex items-center gap-2 text-[#E8DCC8]/40 text-xs font-inter">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                      {duration}
                    </div>
                    <span className="text-[#C8A96A] text-sm font-inter font-medium tracking-wide">
                      {price}
                    </span>
                    {/* Hover Arrow */}
                    <div className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-inter text-[#C8A96A] opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      Réserver
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
