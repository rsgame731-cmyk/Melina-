"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Sparkles, Package, MessageSquare, Crown } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const features = [
  {
    icon: Crown,
    title: "Expert Coloriste",
    description:
      "8 années d'expertise en colorimétrie avancée, balayage californien et techniques exclusives de coloration.",
    accent: "Formation internationale",
  },
  {
    icon: Package,
    title: "Produits Premium",
    description:
      "Nous utilisons exclusivement des gammes professionnelles — Olaplex, L'Oréal Professionnel, Kérastase.",
    accent: "Marques de luxe",
  },
  {
    icon: MessageSquare,
    title: "Consultation Personnalisée",
    description:
      "Chaque rendez-vous débute par une consultation approfondie pour cerner vos envies et votre morphologie.",
    accent: "Sur mesure",
  },
  {
    icon: Sparkles,
    title: "Luxury Experience",
    description:
      "Un atelier d'exception où chaque détail compte — de l'accueil au résultat final, une expérience inoubliable.",
    accent: "Atelier exclusif",
  },
];

export default function WhyChoose() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#0F0F0F] relative overflow-hidden flex flex-col items-center justify-center">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[#C8A96A]/[0.01] rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Editorial Header (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px]">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col items-start text-left w-full"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
                <div className="h-px w-12 bg-[#C8A96A]/40" />
                <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter">
                  Notre engagement
                </span>
              </motion.div>
              
              <motion.h2 
                variants={fadeUp} 
                className="font-playfair text-[clamp(2.5rem,5vw,4rem)] text-[#F8F6F3] mb-10 tracking-tight leading-[1.1]"
              >
                Pourquoi choisir <br />
                <span className="italic text-[#C8A96A]">Melina Serine</span>
              </motion.h2>
              
              <motion.p 
                variants={fadeUp} 
                className="text-[#E8DCC8]/60 text-base md:text-lg font-inter leading-[1.8] max-w-[420px]"
              >
                Une expertise rare au service de votre beauté. Chaque visite est une promesse de perfection, dans un cadre raffiné et intimiste.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Staggered Offset Narrative Grid (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              variants={staggerContainer(0.12)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col gap-20 md:gap-28"
            >
              {features.map(({ icon: Icon, title, description, accent }, i) => {
                const isEven = i % 2 === 1;
                return (
                  <motion.div
                    key={title}
                    variants={fadeUp}
                    className={`flex flex-col md:flex-row items-start gap-8 md:gap-12 relative w-full ${
                      isEven ? "lg:pl-16" : ""
                    }`}
                  >
                    {/* Handcrafted Big Number */}
                    <span className="font-playfair text-7xl md:text-8xl text-[#C8A96A]/20 select-none leading-none shrink-0">
                      0{i + 1}
                    </span>

                    {/* Content Block (No Card Borders) */}
                    <div className="flex-grow pt-2">
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-4 h-4 text-[#C8A96A]" strokeWidth={1.5} />
                        <span className="text-[#C8A96A] text-[9px] tracking-[0.4em] uppercase font-inter opacity-80">
                          {accent}
                        </span>
                      </div>
                      
                      <h3 className="font-playfair text-2xl text-[#F8F6F3] mb-6 leading-[1.2]">
                        {title}
                      </h3>
                      
                      <p className="text-[#E8DCC8]/50 text-sm md:text-base font-inter leading-[1.8] max-w-[500px]">
                        {description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
