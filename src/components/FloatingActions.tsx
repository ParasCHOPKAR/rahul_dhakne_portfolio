"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { LUXURY_EASE } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 no-print">
      {/* Back to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-luxury-900 border border-gold-500/30 text-gold-400 hover:text-gold-200 hover:border-gold-400 flex items-center justify-center shadow-2xl transition-colors duration-200"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Action Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${PORTFOLIO_DATA.contact.phoneDisplay})`}
        title={`WhatsApp: ${PORTFOLIO_DATA.contact.phoneDisplay}`}
        className="group relative flex items-center"
      >
        <span className="hidden sm:inline-flex items-center mr-2.5 px-3 py-1.5 rounded-full bg-luxury-950/95 border border-gold-400/30 text-champagne-light text-xs font-medium shadow-xl opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          WhatsApp • {PORTFOLIO_DATA.contact.phoneDisplay}
        </span>

        <span className="relative w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl ring-2 ring-gold-400/50 hover:ring-gold-300 hover:scale-110 transition-all duration-300">
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none" />
          <WhatsAppIcon className="relative w-6 h-6" />
        </span>
      </a>
    </div>
  );
}
