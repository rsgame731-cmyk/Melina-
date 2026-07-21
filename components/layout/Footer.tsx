"use client";
import { motion } from "framer-motion";
import { Camera, Share2, MessageCircle, MapPin, Clock, Phone } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const hours = [
  { day: "Lundi", time: "Fermé" },
  { day: "Mardi", time: "10:00 - 19:00" },
  { day: "Mercredi", time: "10:00 - 19:00" },
  { day: "Jeudi", time: "10:00 - 20:00" },
  { day: "Vendredi", time: "10:00 - 20:00" },
  { day: "Samedi", time: "09:00 - 18:00" },
  { day: "Dimanche", time: "Fermé" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] pt-[120px] md:pt-[160px] xl:pt-[220px] pb-16 border-t border-white/[0.04] relative overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10 flex flex-col items-center justify-center">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-16 md:gap-20 lg:gap-28 mb-24 w-full"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="flex flex-col items-center justify-center max-w-[400px]">
            <p className="text-[#C8A96A] tracking-[0.3em] text-[10px] uppercase font-inter mb-6 text-center">
              Atelier de coiffure
            </p>
            <h3 className="font-playfair text-3xl text-[#F8F6F3] mb-8 text-center">Melina Serine Hair</h3>
            <p className="text-[#E8DCC8]/60 text-sm font-inter leading-[1.8] mb-10 text-center">
              L&apos;excellence capillaire à Paris. Spécialiste du balayage signature et de la coloration sur-mesure dans un cadre intime et luxueux.
            </p>
            
            {/* Social */}
            <div className="flex items-center justify-center gap-4 mt-10">
              {[
                { icon: Camera, label: "Instagram", href: "#" },
                { icon: Share2, label: "Facebook", href: "#" },
                { icon: MessageCircle, label: "WhatsApp", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#E8DCC8]/50 hover:text-[#C8A96A] hover:border-[#C8A96A]/50 transition-colors bg-[#141414]"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp} className="flex flex-col items-center justify-center">
            <h4 className="text-[#F8F6F3] font-playfair text-xl mb-10 text-center">Contact</h4>
            <ul className="space-y-8 flex flex-col items-center justify-center">
              <li className="flex flex-col items-center justify-center gap-4 text-[#E8DCC8]/60 text-sm font-inter text-center">
                <MapPin className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
                <span className="leading-[1.8]">123 Avenue des Champs-Élysées<br />75008 Paris, France</span>
              </li>
              <li className="flex flex-col items-center justify-center gap-4 text-[#E8DCC8]/60 text-sm font-inter text-center">
                <Phone className="w-5 h-5 text-[#C8A96A] shrink-0" strokeWidth={1.5} />
                <span>+33 1 23 45 67 89</span>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={fadeUp} className="flex flex-col items-center justify-center min-w-[200px]">
            <h4 className="text-[#F8F6F3] font-playfair text-xl mb-10 text-center">Horaires</h4>
            <ul className="space-y-5 w-full">
              {hours.map((schedule) => (
                <li key={schedule.day} className="flex items-center justify-between text-[#E8DCC8]/60 text-sm font-inter w-full gap-8">
                  <span className="text-left flex-1">{schedule.day}</span>
                  <span className={`text-right flex-1 ${schedule.time === "Fermé" ? "text-[#C8A96A]/60" : "text-[#F8F6F3]"}`}>
                    {schedule.time}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-8 border-t border-white/[0.04] flex flex-col items-center justify-center gap-4 w-full"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-[#E8DCC8]/40 text-[11px] font-inter uppercase tracking-widest text-center">
            <a href="#" className="hover:text-[#C8A96A] transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-[#C8A96A] transition-colors">Politique de confidentialité</a>
          </div>
          <p className="text-[#E8DCC8]/40 text-[11px] font-inter uppercase tracking-widest text-center mt-2">
            © {new Date().getFullYear()} Melina Serine Hair. Tous droits réservés.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
