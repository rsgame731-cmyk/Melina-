"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Processus", href: "#processus" },
  { label: "Contact", href: "#rendez-vous" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -88, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[9000] transition-all duration-500 h-[88px] flex items-center ${
          scrolled
            ? "bg-[#0F0F0F]/90 backdrop-blur-2xl shadow-[0_1px_0_0_rgba(200,169,106,0.1)]"
            : "bg-transparent"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-start justify-center text-left group shrink-0"
          >
            <span className="font-playfair text-[#F8F6F3] text-xl lg:text-2xl tracking-wide group-hover:text-[#C8A96A] transition-colors duration-500">
              Melina Serine
            </span>
            <span className="text-[#C8A96A] text-[9px] lg:text-[10px] tracking-[0.4em] uppercase font-inter mt-1 opacity-80">
              Hair · Coloriste
            </span>
          </button>

          {/* Desktop nav - Hidden on tablet/mobile */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-12 xl:gap-16">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative text-[#E8DCC8]/70 hover:text-[#F8F6F3] text-[12px] tracking-[0.15em] uppercase font-inter transition-colors duration-500 group py-2"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#C8A96A] group-hover:w-full transition-all duration-500 ease-out" />
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center justify-end shrink-0">
            <motion.button
              onClick={() => scrollTo("#rendez-vous")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative h-[52px] px-8 xl:px-10 bg-transparent border border-[#C8A96A]/30 hover:border-[#C8A96A] text-[#F8F6F3] text-[11px] tracking-[0.2em] uppercase font-inter overflow-hidden group flex items-center justify-center rounded-sm transition-colors duration-500"
            >
              <span className="absolute inset-0 bg-[#C8A96A] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.25,0.46,0.45,0.94]" />
              <span className="relative z-10 mix-blend-difference group-hover:text-[#0F0F0F] transition-colors duration-500">
                Prendre Rendez-vous
              </span>
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-[#F8F6F3] p-2 -mr-2 hover:text-[#C8A96A] transition-colors duration-300"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[8999] bg-[#0F0F0F]/95 backdrop-blur-3xl flex flex-col items-center justify-center px-6"
          >
            <div className="flex flex-col items-center justify-center gap-8 w-full max-w-sm">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  onClick={() => scrollTo(link.href)}
                  className="font-playfair text-3xl md:text-4xl text-[#F8F6F3] hover:text-[#C8A96A] transition-colors duration-500"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="w-full mt-8"
              >
                <button
                  onClick={() => scrollTo("#rendez-vous")}
                  className="w-full h-[60px] bg-[#C8A96A] text-[#0F0F0F] text-[12px] tracking-[0.2em] uppercase font-inter font-medium flex items-center justify-center rounded-sm hover:bg-[#E8DCC8] transition-colors duration-500"
                >
                  Prendre Rendez-vous
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

