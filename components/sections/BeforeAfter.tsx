"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Image from "next/image";

const items = [
  { 
    id: 1, 
    src: "/gallery_1.png", 
    alt: "Balayage Champagne Blond", 
    title: "Champagne Blond", 
    colSpan: "lg:col-span-7", 
    aspect: "aspect-[3/4]",
    offset: "lg:pr-12"
  },
  { 
    id: 2, 
    src: "/gallery_2.png", 
    alt: "Ombré Caramel", 
    title: "Ombré Caramel", 
    colSpan: "lg:col-span-5", 
    aspect: "aspect-[4/5]",
    offset: "lg:pt-24 lg:pl-8"
  },
  { 
    id: 3, 
    src: "/gallery_3.png", 
    alt: "Balayage Miel Signature", 
    title: "Miel Doré", 
    colSpan: "lg:col-span-5", 
    aspect: "aspect-square",
    offset: "lg:pr-8"
  },
  { 
    id: 4, 
    src: "/gallery_4.png", 
    alt: "Rose Gold Reflections", 
    title: "Reflets Cuivrés", 
    colSpan: "lg:col-span-7", 
    aspect: "aspect-[3/4]",
    offset: "lg:pl-16"
  },
];

export default function BeforeAfter() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="realisations" className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#0F0F0F] relative">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
        
        {/* Header - Centered but clean */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center justify-center gap-8 mb-[80px] md:mb-[100px] text-center w-full"
        >
          <div className="flex flex-col items-center justify-center">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C8A96A]/50" />
              <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter text-center">Galerie</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C8A96A]/50" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(2.8rem,6vw,4.5rem)] text-[#F8F6F3] tracking-tight leading-[1.1] max-w-[600px] text-center mt-10">
              Nos <span className="italic text-[#C8A96A]">réalisations</span>
            </motion.h2>
          </div>
          
          <motion.div variants={fadeUp} className="flex flex-col items-center justify-center max-w-[620px]">
            <p className="text-[#E8DCC8]/60 text-base md:text-lg font-inter leading-[1.8] mb-10 text-center">
              Chaque nuance est une œuvre unique. Découvrez les transformations réalisées dans notre atelier parisien.
            </p>
            
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full border border-[#C8A96A]/30 flex items-center justify-center group-hover:bg-[#C8A96A] transition-colors duration-500">
                <svg className="w-4 h-4 text-[#C8A96A] group-hover:text-[#0F0F0F] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </div>
              <span className="text-[#E8DCC8]/70 text-[11px] tracking-[0.2em] uppercase font-inter group-hover:text-[#C8A96A] transition-colors">
                @melinaserine
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* Asymmetrical Offset Editorial Grid */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12 items-start w-full"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              className={`${item.colSpan} ${item.offset} w-full`}
            >
              <div className="group relative w-full overflow-hidden rounded-[24px] bg-[#161616] border border-white/5 shadow-2xl">
                {/* Image Frame */}
                <div className={`relative w-full ${item.aspect} overflow-hidden`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-w-1024px) 100vw, 600px"
                  />
                  {/* Luxury hover frame & overlay */}
                  <div className="absolute inset-0 bg-[#0F0F0F]/30 group-hover:bg-[#0F0F0F]/10 transition-colors duration-700 pointer-events-none" />
                  <div className="absolute inset-0 border border-[#C8A96A]/0 group-hover:border-[#C8A96A]/20 m-4 rounded-[16px] transition-all duration-700 pointer-events-none" />
                </div>

                {/* Overlapping/Offset Label inside the card */}
                <div className="absolute bottom-6 left-6 z-20 flex flex-col items-start translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-playfair text-xl md:text-2xl text-[#F8F6F3] italic drop-shadow-md">
                    {item.title}
                  </span>
                  <span className="text-[#C8A96A] text-[9px] tracking-[0.4em] uppercase font-inter mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Découvrir la nuance
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all button - Spacious */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-[100px] flex items-center justify-center w-full"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="relative group h-[60px] px-20 text-[#E8DCC8]/70 hover:text-[#C8A96A] text-[11px] tracking-[0.2em] uppercase font-inter font-medium transition-colors duration-300 flex items-center justify-center border border-[#C8A96A]/20 hover:border-[#C8A96A]/50 rounded-full text-center"
          >
            Voir toutes les réalisations sur Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
