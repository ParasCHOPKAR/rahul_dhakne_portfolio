"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { LUXURY_EASE, VIEWPORT_CONFIG } from "@/components/MotionPrimitives";

interface SectionHeaderProps {
  sectionNumber?: string;
  eyebrow: string;
  icon: LucideIcon;
  titlePrefix: string;
  titleHighlight: string;
  description?: string;
}

/**
 * Unified editorial section header with animated eyebrow, serif title, and expanding rule.
 */
export default function SectionHeader({
  sectionNumber,
  eyebrow,
  icon: Icon,
  titlePrefix,
  titleHighlight,
  description,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.65, ease: LUXURY_EASE }}
      className="flex flex-col items-center text-center mb-16"
    >
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-4">
        <Icon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
        {sectionNumber && (
          <span className="font-mono text-[11px] opacity-80">{sectionNumber} •</span>
        )}
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-light tracking-tight leading-tight">
        {titlePrefix} <span className="text-gold-gradient">{titleHighlight}</span>
      </h2>

      {description && (
        <p className="text-luxury-muted text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
          {description}
        </p>
      )}

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.75, delay: 0.15, ease: LUXURY_EASE }}
        className="w-24 h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-transparent mt-5 rounded-full origin-center"
      />
    </motion.div>
  );
}
