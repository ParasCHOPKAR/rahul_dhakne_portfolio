"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  GraduationCap,
  Award,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ExecutiveProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExecutiveProfileModal({
  isOpen,
  onClose,
}: ExecutiveProfileModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-luxury-950 border border-gold-500/40 rounded-3xl shadow-2xl z-10 p-6 sm:p-10 text-luxury-light"
        >
          {/* Top Actions Bar (Non-print) */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-gold-500/20 no-print">
            <div className="flex items-center space-x-2 text-xs font-mono text-gold-400">
              <Award className="w-4 h-4" />
              <span>OFFICIAL EXECUTIVE PROFILE & BRAND BRIEF</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/30 text-gold-300 text-xs font-medium transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-luxury-900 hover:bg-luxury-800 text-luxury-muted hover:text-luxury-light transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Executive Dossier Content */}
          <div className="space-y-8">
            
            {/* Header Identity */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-5 pb-6 border-b border-luxury-800">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-gold-400/40 bg-luxury-900 shadow-gold-subtle shrink-0">
                  <Image
                    src="/images/rahul-dhakne-portrait.jpg"
                    alt="Rahul Sharad Dhakne"
                    fill
                    priority
                    sizes="96px"
                    className="object-cover object-[52%_0%] scale-[1.4] origin-[52.5%_4%]"
                  />
                </div>
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded bg-gold-500/10 border border-gold-500/20 text-[10px] font-mono font-bold text-gold-400 uppercase tracking-widest mb-1.5">
                    Institution Builder
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-luxury-light">
                    RAHUL SHARAD DHAKNE
                  </h1>
                  <p className="text-xs uppercase tracking-widest font-semibold text-gold-400 mt-1">
                    Entrepreneur | Founder | Business Leader
                  </p>
                  <p className="font-serif italic text-sm text-gold-200 mt-2">
                    &ldquo;{PORTFOLIO_DATA.personal.tagline}&rdquo;
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right space-y-1 text-xs text-luxury-muted font-mono">
                <p className="text-luxury-light font-bold">Chhatrapati Sambhajinagar</p>
                <p>Maharashtra, India</p>
                <p className="text-champagne-light font-semibold">
                  WhatsApp: {PORTFOLIO_DATA.contact.phoneDisplay}
                </p>
                <p className="text-gold-400 font-semibold">Flagship Founder</p>
              </div>
            </div>

            {/* Executive Bio */}
            <div>
              <h2 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wider mb-2">
                Executive Profile Summary
              </h2>
              <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                {PORTFOLIO_DATA.personal.executiveSummary}
              </p>
            </div>

            {/* Academic Credential */}
            <div className="p-4 rounded-xl bg-luxury-900/60 border border-gold-500/20 flex items-start space-x-3">
              <GraduationCap className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-luxury-light">
                  {PORTFOLIO_DATA.personal.education.degree}
                </p>
                <p className="text-xs text-gold-300">
                  {PORTFOLIO_DATA.personal.education.institution}, {PORTFOLIO_DATA.personal.education.location}
                </p>
                <p className="text-[11px] text-luxury-muted mt-1">
                  {PORTFOLIO_DATA.personal.education.specialization} — {PORTFOLIO_DATA.personal.education.description}
                </p>
              </div>
            </div>

            {/* Flagship Ventures */}
            <div>
              <h2 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wider mb-4">
                Flagship Business Ventures
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Venture 01 */}
                <div className="p-4 rounded-xl bg-luxury-900/80 border border-gold-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gold-400 font-bold">
                      VENTURE 01
                    </span>
                    <span className="text-[10px] font-semibold text-luxury-muted">
                      Founder
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-luxury-light">
                    Shreya Loans & Finance
                  </h3>
                  <p className="text-[11px] text-gold-300 italic">
                    &ldquo;{PORTFOLIO_DATA.shreyaFinance.vision}&rdquo;
                  </p>
                  <div className="pt-2">
                    <p className="text-[10px] font-mono uppercase text-luxury-muted mb-1">
                      Financing Services Portfolio:
                    </p>
                    <ul className="text-[11px] text-luxury-light grid grid-cols-2 gap-1">
                      {PORTFOLIO_DATA.shreyaFinance.services.map((s) => (
                        <li key={s.id}>• {s.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Venture 02 */}
                <div className="p-4 rounded-xl bg-luxury-900/80 border border-gold-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gold-400 font-bold">
                      VENTURE 02
                    </span>
                    <span className="text-[10px] font-semibold text-luxury-muted">
                      Founder
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-luxury-light">
                    Lambodar LightCrafters India
                  </h3>
                  <p className="text-[11px] text-gold-300 italic">
                    &ldquo;{PORTFOLIO_DATA.lambodarLighting.vision}&rdquo;
                  </p>
                  <div className="pt-2">
                    <p className="text-[10px] font-mono uppercase text-luxury-muted mb-1">
                      Product Portfolio:
                    </p>
                    <ul className="text-[11px] text-luxury-light grid grid-cols-2 gap-1">
                      {PORTFOLIO_DATA.lambodarLighting.products.map((p) => (
                        <li key={p.id}>• {p.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Interests */}
            <div>
              <h2 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wider mb-2">
                Strategic Business Focus
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {PORTFOLIO_DATA.businessInterests.map((bi) => (
                  <div key={bi.id} className="p-2.5 rounded-lg bg-luxury-900/40 border border-luxury-800">
                    <strong className="text-gold-300 block">{bi.title}</strong>
                    <span className="text-[11px] text-luxury-muted">{bi.description}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-luxury-900/50 border border-gold-500/20">
                <span className="text-[10px] font-mono uppercase font-bold text-gold-400 block mb-1">
                  Vision Statement
                </span>
                <p className="text-xs text-luxury-light italic leading-relaxed">
                  &ldquo;{PORTFOLIO_DATA.visionMission.vision.quote}&rdquo;
                </p>
              </div>
              <div className="p-4 rounded-xl bg-luxury-900/50 border border-gold-500/20">
                <span className="text-[10px] font-mono uppercase font-bold text-gold-400 block mb-1">
                  Mission Statement
                </span>
                <p className="text-xs text-luxury-light italic leading-relaxed">
                  &ldquo;{PORTFOLIO_DATA.visionMission.mission.quote}&rdquo;
                </p>
              </div>
            </div>

            {/* 6 Leadership Principles */}
            <div>
              <h2 className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wider mb-2">
                Leadership Philosophy (6 Tenets)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {PORTFOLIO_DATA.leadershipPhilosophy.map((item) => (
                  <div key={item.number} className="flex items-start space-x-2">
                    <span className="font-mono text-gold-400 font-bold">{item.number}.</span>
                    <div>
                      <span className="text-luxury-light font-semibold block">{item.title}</span>
                      <span className="text-[11px] text-luxury-muted">{item.essence}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Sign-off */}
            <div className="pt-6 border-t border-luxury-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-luxury-muted">
              <div>
                <p className="font-serif font-bold text-gold-300 text-sm">
                  Rahul Sharad Dhakne
                </p>
                <p className="text-[11px]">
                  &ldquo;{PORTFOLIO_DATA.personal.motto}&rdquo;
                </p>
              </div>
              <div className="text-right font-mono text-[10px]">
                <p>Website: rahuldhakne.com</p>
                <p>WhatsApp: {PORTFOLIO_DATA.contact.phoneDisplay}</p>
                <p>Confidential Executive Brief</p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
