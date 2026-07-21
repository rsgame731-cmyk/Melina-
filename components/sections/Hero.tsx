"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, blurReveal, staggerContainer } from "@/lib/animations";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

const words = ["L'Art", "du", "Balayage", "Signature"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const scrollToBooking = () =>
    document.querySelector("#rendez-vous")?.scrollIntoView({ behavior: "smooth" });
  const scrollToGallery = () =>
    document.querySelector("#realisations")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0F0F0F] pt-[88px] pb-16"
    >
      {/* Background gradients & soft glows */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F0F] via-[#111111] to-[#0F0F0F]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C8A96A]/[0.02] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#E8DCC8]/[0.01] rounded-full blur-[120px]" />
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Column - 7 cols on desktop: Editorial content */}
          <motion.div
            style={{ opacity }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Pre-heading label */}
            <motion.div
              variants={blurReveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4 mb-10"
            >
              <div className="h-px w-12 bg-[#C8A96A]/40" />
              <span className="text-[#C8A96A] text-[10px] tracking-[0.6em] uppercase font-inter font-light">
                Coloriste Exclusif · Paris
              </span>
            </motion.div>

            {/* Animated headline */}
            <motion.h1
              variants={staggerContainer(0.12, 0.4)}
              initial="hidden"
              animate="visible"
              className="font-playfair text-[clamp(2.8rem,6.5vw,6rem)] leading-[1.1] text-[#F8F6F3] mb-14 tracking-tight w-full flex flex-wrap items-center gap-x-[0.25em] gap-y-[0.1em]"
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 50, rotateX: -10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
                    },
                  }}
                  className="inline-block"
                >
                  {word === "Balayage" ? (
                    <span className="italic text-[#C8A96A] font-playfair">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.0 }}
              className="text-[#E8DCC8]/70 text-base md:text-lg font-inter font-light max-w-[580px] mb-16 leading-[1.8]"
            >
              Une expérience capillaire d'exception. Chaque nuance est créée sur mesure pour révéler votre beauté unique, au cœur d'un atelier confidentiel dédié à l'excellence.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              variants={staggerContainer(0.1, 1.1)}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full sm:w-auto"
            >
              <motion.button
                variants={fadeUp}
                onClick={scrollToBooking}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-[60px] px-20 bg-[#C8A96A] text-[#0F0F0F] text-[11px] tracking-[0.25em] uppercase font-inter font-medium rounded-full shadow-xl shadow-[#C8A96A]/10 flex items-center justify-center overflow-hidden group text-center"
              >
                <span className="absolute inset-0 bg-[#E8DCC8] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <span className="relative z-10">Prendre Rendez-vous</span>
              </motion.button>

              <motion.button
                variants={fadeUp}
                onClick={scrollToGallery}
                className="relative group h-[60px] px-16 text-[#E8DCC8]/70 hover:text-[#C8A96A] text-[11px] tracking-[0.2em] uppercase font-inter font-medium transition-colors duration-300 flex items-center justify-center text-center"
              >
                Voir nos réalisations
                <span className="absolute bottom-[14px] left-1/2 -translate-x-1/2 w-0 h-px bg-[#C8A96A] group-hover:w-[calc(100%-80px)] transition-all duration-500 ease-out" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - 5 cols on desktop: Asymmetrical floating image block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.6 }}
            className="lg:col-span-5 flex justify-center lg:justify-end w-full"
          >
            <motion.div
              className="relative w-full max-w-[380px] aspect-[3/4] rounded-t-[180px] rounded-b-[24px] overflow-hidden border border-[#C8A96A]/15 shadow-2xl shadow-black/40"
            >
              {/* Gold overlay card accent */}
              <div className="absolute inset-0 border border-[#C8A96A]/10 m-3 rounded-t-[170px] rounded-b-[18px] pointer-events-none z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/60 via-transparent to-transparent z-10" />
              
              <Image
                src="/hero_hair.png"
                alt="Balayage Signature Melina Serine"
                fill
                priority
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-w-768px) 100vw, 360px"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-3 text-[#E8DCC8]/30 z-10 w-full text-center"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase font-inter">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
