"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Only show once per session
    const seen = sessionStorage.getItem("ms-loaded");
    if (seen) {
      setVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 18;
      });
    }, 100);

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("ms-loaded", "1");
    }, 2400);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0F0F0F]"
        >
          {/* Logo reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="text-center mb-12"
          >
            <p className="text-[#C8A96A] tracking-[0.4em] text-xs uppercase mb-3 font-inter">
              Atelier de coiffure
            </p>
            <h1 className="font-playfair text-5xl text-[#F8F6F3] tracking-wide">
              Melina Serine
            </h1>
            <div className="flex items-center gap-3 mt-2 justify-center">
              <div className="h-px w-12 bg-[#C8A96A]/50" />
              <p className="text-[#E8DCC8] text-xs tracking-[0.3em] uppercase font-inter">Hair</p>
              <div className="h-px w-12 bg-[#C8A96A]/50" />
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-48 h-px bg-white/10 relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#C8A96A]"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "easeOut" }}
            />
          </motion.div>

          {/* Decorative dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                className="w-1 h-1 rounded-full bg-[#C8A96A]"
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
