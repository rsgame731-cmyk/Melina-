"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Image as ImageIcon, Calendar, CheckCircle } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choisissez votre service",
    description:
      "Explorez nos prestations exclusives et sélectionnez le diagnostic ou le balayage correspondant à votre désir de transformation.",
  },
  {
    number: "02",
    icon: ImageIcon,
    title: "Partagez votre inspiration",
    description:
      "Téléchargez vos photos d'inspiration ainsi qu'une photo de vos cheveux actuels pour nous permettre de préparer au mieux votre diagnostic.",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Choisissez votre date",
    description:
      "Sélectionnez le créneau qui vous convient parmi nos disponibilités. Nous limitons nos places pour vous offrir un moment privilégié.",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Confirmation",
    description:
      "Recevez votre confirmation par SMS et email avec toutes les consignes de préparation pour votre journée de transformation.",
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="processus" className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#0F0F0F] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#E8DCC8]/[0.01] rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Header - Centered */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-[96px] md:mb-[120px] flex flex-col items-center justify-center w-full"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C8A96A]/40" />
            <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter text-center">Comment ça marche</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C8A96A]/40" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(2.8rem,6vw,4.5rem)] text-[#F8F6F3] tracking-tight leading-[1.1] mt-8 max-w-[800px] mx-auto text-center">
            Votre parcours <span className="italic text-[#C8A96A]">beauté</span>
          </motion.h2>
        </motion.div>

        {/* Alternate Vertical Timeline */}
        <div className="relative w-full">
          
          {/* Timeline Center Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/[0.04] -translate-x-1/2">
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
              className="w-full bg-[#C8A96A]/30 origin-top"
            />
          </div>

          <motion.div
            variants={staggerContainer(0.2)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-20 relative"
          >
            {steps.map(({ number, icon: Icon, title, description }, i) => {
              const isEven = i % 2 === 1;
              return (
                <motion.div
                  key={number}
                  variants={fadeUp}
                  className={`relative flex flex-col lg:flex-row items-stretch w-full ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Column (5 cols) */}
                  <div className={`w-full lg:w-[calc(50%-48px)] pl-16 lg:pl-0 ${
                    isEven ? "lg:text-left" : "lg:text-right"
                  }`}>
                    <div className={`flex flex-col gap-3 ${
                      isEven ? "lg:items-start" : "lg:items-end"
                    }`}>
                      <span className="text-[#C8A96A]/60 text-[10px] tracking-[0.5em] uppercase font-inter leading-none mb-1">
                        Étape {number}
                      </span>
                      <h3 className="font-playfair text-2xl md:text-3xl text-[#F8F6F3] tracking-tight leading-[1.2]">
                        {title}
                      </h3>
                      <p className={`text-[#E8DCC8]/50 text-sm md:text-base font-inter leading-[1.8] max-w-[400px] ${
                        isEven ? "text-left" : "lg:text-right text-left"
                      }`}>
                        {description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot Column — left:8 on mobile, centered on desktop */}
                  <div className="absolute left-8 lg:left-1/2 top-1 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="w-12 h-12 rounded-full bg-[#181818] border border-[#C8A96A]/20 shadow-xl flex items-center justify-center group"
                    >
                      <Icon className="w-4 h-4 text-[#C8A96A]" strokeWidth={1.5} />
                    </motion.div>
                  </div>

                  {/* Asymmetric Offset Typography / Visual Space Column (5 cols) */}
                  <div className="hidden lg:block lg:w-[calc(50%-48px)] self-center">
                    <div className={`flex ${isEven ? "justify-end pr-12" : "justify-start pl-12"}`}>
                      <span className="font-playfair text-9xl text-white/[0.015] select-none leading-none pointer-events-none">
                        {number}
                      </span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
