"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const faqs = [
  {
    question: "Quelle est la différence entre un balayage et des mèches ?",
    answer: "Le balayage est une technique de coloration à l'air libre qui offre un fondu naturel et sans démarcation à la racine, comme un effet retour de vacances. Les mèches utilisent du papier aluminium pour un contraste plus marqué et uniforme de la racine aux pointes.",
  },
  {
    question: "Combien de temps dure la prestation ?",
    answer: "Un balayage signature prend en moyenne entre 3h et 4h. Ce temps inclut la consultation, le travail d'éclaircissement minutieux, le gloss pour patiner le reflet, le soin profond et le coiffage.",
  },
  {
    question: "Comment entretenir mon balayage à la maison ?",
    answer: "Nous recommandons d'utiliser des shampoings sans sulfates professionnels et de faire un soin hydratant à chaque lavage. Une routine Olaplex (N°3) est idéale pour maintenir la force du cheveu. Évitez les huiles teintées qui pourraient altérer votre blond.",
  },
  {
    question: "Faut-il faire un gloss entre deux balayages ?",
    answer: "Oui, c'est fortement recommandé. Un gloss (ou patine) tous les 2 à 3 mois permet de neutraliser les faux reflets (jaunes ou cuivrés) qui apparaissent avec le temps, et de redonner une brillance miroir à votre couleur.",
  },
];

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#121212] relative overflow-hidden">
      {/* Background aesthetic */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C8A96A]/[0.01] rounded-full blur-[100px]" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Section Header (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px]">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col items-start text-left w-full"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
                <div className="h-px w-12 bg-[#C8A96A]/40" />
                <span className="text-[#C8A96A] text-[10px] tracking-[0.5em] uppercase font-inter">FAQ</span>
              </motion.div>
              
              <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(2.5rem,5vw,4rem)] text-[#F8F6F3] tracking-tight leading-[1.1] mb-10">
                Questions <br />
                <span className="italic text-[#C8A96A]">Fréquentes</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="text-[#E8DCC8]/60 text-base font-inter leading-[1.8] max-w-[340px]">
                Retrouvez toutes les réponses pour bien préparer votre visite et prendre soin de votre signature capillaire. Pour toute autre question, contactez-nous directement.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Clean Accordion Stack (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-6 w-full"
            >
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="border-b border-white/[0.06] overflow-hidden flex flex-col w-full"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
                    >
                      <span className="font-playfair text-lg md:text-xl text-[#F8F6F3] group-hover:text-[#C8A96A] transition-colors leading-[1.4] flex-grow">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#C8A96A]">
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                          className="w-full"
                        >
                          <p className="text-[#E8DCC8]/50 font-inter text-sm md:text-base leading-[1.8] pb-8">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
