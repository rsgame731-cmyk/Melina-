"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { Upload, X, Check, Loader2, Calendar, MapPin, Phone } from "lucide-react";
import { fadeUp, staggerContainer, fadeDown } from "@/lib/animations";

export default function Booking() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [files, setFiles] = useState<{ inspo: File | null; current: File | null }>({
    inspo: null,
    current: null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const handleFileChange = (type: "inspo" | "current", e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFiles((prev) => ({ ...prev, [type]: e.target.files![0] }));
    }
  };

  const removeFile = (type: "inspo" | "current") => {
    setFiles((prev) => ({ ...prev, [type]: null }));
  };

  return (
    <section ref={ref} id="rendez-vous" className="py-[120px] md:py-[160px] xl:py-[220px] bg-[#121212] relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C8A96A]/[0.01] rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Editorial Info Card (5 cols) */}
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
                  Réservation
                </span>
              </motion.div>

              <motion.h2 variants={fadeUp} className="font-playfair text-[clamp(2.5rem,5vw,4.5rem)] text-[#F8F6F3] tracking-tight leading-[1.1] mb-10">
                Prendre <br />
                <span className="italic text-[#C8A96A]">Rendez-vous</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="text-[#E8DCC8]/60 text-base font-inter leading-[1.8] mb-12">
                Remplissez notre formulaire de diagnostic confidentiel. Nous vous recontacterons sous 24 heures pour concevoir votre diagnostic capillaire et planifier votre moment d'exception.
              </motion.p>

              {/* Direct Details Stack */}
              <motion.div variants={fadeUp} className="space-y-6 w-full pt-8 border-t border-white/[0.06]">
                <div className="flex items-start gap-4 text-[#E8DCC8]/70">
                  <MapPin className="w-5 h-5 text-[#C8A96A] shrink-0 mt-1" strokeWidth={1.5} />
                  <span className="text-sm font-inter leading-relaxed">
                    Atelier Confidentiel, 123 Avenue des Champs-Élysées, 75008 Paris
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[#E8DCC8]/70">
                  <Phone className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
                  <span className="text-sm font-inter">+33 1 23 45 67 89</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Frameless integrated form with underline fields (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.3 }}
              className="w-full"
            >
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                  
                  {/* Name Input */}
                  <div className="space-y-4 flex flex-col items-start w-full">
                    <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-transparent border-b border-white/[0.08] focus:border-[#C8A96A]/60 py-3 text-[#F8F6F3] font-inter placeholder:text-white/20 placeholder:font-light focus:outline-none transition-colors"
                      placeholder="Ex: Camille Dubois"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-4 flex flex-col items-start w-full">
                    <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-transparent border-b border-white/[0.08] focus:border-[#C8A96A]/60 py-3 text-[#F8F6F3] font-inter placeholder:text-white/20 placeholder:font-light focus:outline-none transition-colors"
                      placeholder="Ex: 06 12 34 56 78"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-4 flex flex-col items-start w-full">
                  <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                    Prestation souhaitée *
                  </label>
                  <div className="relative w-full">
                    <select
                      required
                      className="w-full bg-transparent border-b border-white/[0.08] focus:border-[#C8A96A]/60 py-3 pr-8 text-[#F8F6F3] font-inter appearance-none focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="" disabled selected className="text-[#0F0F0F] italic">
                        Sélectionnez votre prestation
                      </option>
                      <option value="balayage" className="text-[#0F0F0F]">Balayage Signature</option>
                      <option value="coloration" className="text-[#0F0F0F]">Coloration</option>
                      <option value="ombre" className="text-[#0F0F0F]">Ombré Hair</option>
                      <option value="consultation" className="text-[#0F0F0F]">Consultation uniquement</option>
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-3.5 h-3.5 text-[#C8A96A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* File Uploads - Frameless layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                  
                  {/* Photo Inspo */}
                  <div className="space-y-4 flex flex-col items-start w-full">
                    <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                      Photo d&apos;inspiration
                    </label>
                    <div className="relative w-full h-32 border border-dashed border-white/10 rounded-2xl bg-white/[0.01] flex flex-col items-center justify-center group hover:border-[#C8A96A]/40 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange("inspo", e)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      {files.inspo ? (
                        <div className="flex flex-col items-center gap-2 z-20 text-center px-4">
                          <Check className="w-5 h-5 text-[#C8A96A]" />
                          <span className="text-xs text-[#E8DCC8] truncate max-w-[160px]">{files.inspo.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile("inspo")}
                            className="text-[9px] text-red-400 hover:text-red-300 uppercase tracking-widest mt-1"
                          >
                            Retirer
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-white/30 group-hover:text-[#C8A96A]/80 transition-colors text-center">
                          <Upload className="w-5 h-5" strokeWidth={1.5} />
                          <span className="text-[9px] tracking-widest uppercase">Télécharger</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Photo Actuelle */}
                  <div className="space-y-4 flex flex-col items-start w-full">
                    <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                      Vos cheveux actuels *
                    </label>
                    <div className="relative w-full h-32 border border-dashed border-white/10 rounded-2xl bg-white/[0.01] flex flex-col items-center justify-center group hover:border-[#C8A96A]/40 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        required={!files.current}
                        onChange={(e) => handleFileChange("current", e)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      {files.current ? (
                        <div className="flex flex-col items-center gap-2 z-20 text-center px-4">
                          <Check className="w-5 h-5 text-[#C8A96A]" />
                          <span className="text-xs text-[#E8DCC8] truncate max-w-[160px]">{files.current.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile("current")}
                            className="text-[9px] text-red-400 hover:text-red-300 uppercase tracking-widest mt-1"
                          >
                            Retirer
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-white/30 group-hover:text-[#C8A96A]/80 transition-colors text-center">
                          <Upload className="w-5 h-5" strokeWidth={1.5} />
                          <span className="text-[9px] tracking-widest uppercase">Télécharger</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message / Additional info */}
                <div className="space-y-4 flex flex-col items-start w-full">
                  <label className="text-[#E8DCC8]/80 text-[10px] font-inter uppercase tracking-[0.2em]">
                    Précisions supplémentaires
                  </label>
                  <textarea
                    rows={3}
                    className="w-full bg-transparent border-b border-white/[0.08] focus:border-[#C8A96A]/60 py-3 text-[#F8F6F3] font-inter placeholder:text-white/20 placeholder:font-light focus:outline-none transition-colors resize-none"
                    placeholder="Historique chimique, lissages récents, allergies ou désirs spécifiques..."
                  />
                </div>

                {/* Submit button */}
                <div className="pt-8 flex items-center justify-start w-full">
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    className="relative overflow-hidden group h-[60px] px-20 bg-[#C8A96A] text-[#0F0F0F] text-[11px] tracking-[0.25em] uppercase font-inter font-medium rounded-full shadow-xl shadow-[#C8A96A]/10 disabled:opacity-70 flex items-center justify-center text-center"
                  >
                    <span className="absolute inset-0 bg-[#E8DCC8] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                    <span className="relative flex items-center justify-center gap-3 transition-colors duration-300 text-center">
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Loader2 className="w-4 h-4" />
                          </motion.div>
                          Envoi confidentiel...
                        </>
                      ) : (
                        "Envoyer la demande"
                      )}
                    </span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Confirmed Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-[#0F0F0F]/80 backdrop-blur-sm flex items-center justify-center p-6 text-center"
          >
            <motion.div
              variants={fadeDown}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="bg-[#161616] rounded-[24px] p-12 max-w-md w-full text-center relative border border-white/5 flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setSuccess(false)}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-16 h-16 bg-[#C8A96A]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-[#C8A96A]" strokeWidth={2} />
              </div>
              
              <h3 className="font-playfair text-3xl text-[#F8F6F3] mb-4 text-center">Demande reçue</h3>
              <p className="text-[#E8DCC8]/60 font-inter text-sm leading-[1.8] mb-8 text-center max-w-[300px]">
                Votre demande de diagnostic privé a bien été enregistrée. Nous vous contacterons sous 24h.
              </p>
              
              <button
                onClick={() => setSuccess(false)}
                className="w-full h-[60px] bg-[#C8A96A] text-[#0F0F0F] text-[11px] tracking-[0.2em] uppercase font-inter font-medium rounded-full text-center"
              >
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
