"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#0F0F0F] relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Dynamic Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] to-[#0F0F0F]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A96A]/[0.02] rounded-full blur-[100px]" />
      </motion.div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10 flex flex-col items-center justify-center">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center justify-center w-full"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px w-12 bg-[#C8A96A]/40" />
            <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter text-center">
              Passez à l&apos;action
            </span>
            <div className="h-px w-12 bg-[#C8A96A]/40" />
          </motion.div>

          <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(3rem,8vw,6rem)] text-[#F8F6F3] mb-12 leading-[1.1] tracking-tight text-center">
            Sublimez votre <span className="italic text-[#C8A96A]">chevelure</span>
          </motion.h2>
          
          <motion.p variants={fadeUp} className="text-[#E8DCC8]/60 text-base md:text-lg font-inter max-w-[620px] mx-auto leading-[1.8] mb-20 text-center">
            Offrez-vous une transformation capillaire d'exception. Réservez votre diagnostic personnalisé dès aujourd'hui dans notre atelier parisien.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full">
            <motion.button
              onClick={() => document.querySelector("#rendez-vous")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative overflow-hidden group h-[60px] px-20 bg-[#C8A96A] text-[#0F0F0F] text-[11px] tracking-[0.25em] uppercase font-inter font-medium rounded-full shadow-xl shadow-[#C8A96A]/15 flex items-center justify-center text-center"
            >
              <span className="absolute inset-0 bg-[#E8DCC8] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative transition-colors duration-300 text-center">Réserver maintenant</span>
            </motion.button>

            <motion.a
              href="https://wa.me/33600000000"
              target="_blank"
              rel="noreferrer"
              className="relative group h-[60px] px-20 text-[#E8DCC8]/70 hover:text-[#C8A96A] text-[11px] tracking-[0.2em] uppercase font-inter font-medium transition-colors duration-300 flex items-center justify-center border border-white/10 hover:border-[#C8A96A]/40 rounded-full text-center"
            >
              Contactez-nous sur WhatsApp
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
