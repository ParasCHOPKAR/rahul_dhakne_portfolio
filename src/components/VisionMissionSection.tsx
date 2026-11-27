"use client";

import {
  Eye,
  Flag,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import SectionHeader from "@/components/SectionHeader";
import { Reveal } from "@/components/MotionPrimitives";

export default function VisionMissionSection() {
  return (
    <section id="vision-mission" className="relative py-24 sm:py-28 bg-luxury-900/40 overflow-hidden">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="04"
          eyebrow="Guiding Purpose & Direction"
          icon={Globe}
          titlePrefix="Vision &"
          titleHighlight="Mission"
          description="A relentless commitment to institution-building, socio-economic value creation, and national progress."
        />

        {/* Dual Luxury Cards: Vision and Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-14">
          
          {/* VISION CARD */}
          <Reveal className="glass-panel glass-panel-hover p-8 sm:p-10 rounded-3xl border-gold-500/30 flex flex-col justify-between relative overflow-hidden group shadow-2xl">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-gold-500/10 rounded-full blur-2xl group-hover:bg-gold-500/15 transition-all" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-colors duration-300">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold px-3 py-1 rounded bg-luxury-950 border border-gold-500/20">
                  Long-Term Horizon
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light mb-4">
                {PORTFOLIO_DATA.visionMission.vision.title}
              </h3>

              <div className="p-5 rounded-2xl bg-luxury-950/70 border-l-4 border-gold-400 border-y border-r border-gold-500/15 mb-6">
                <p className="font-serif italic text-base sm:text-lg text-gold-200 leading-relaxed">
                  &ldquo;{PORTFOLIO_DATA.visionMission.vision.quote}&rdquo;
                </p>
              </div>
            </div>

            {/* Strategic Pillars of Vision */}
            <div className="pt-6 border-t border-luxury-800 space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 block mb-2">
                Vision Pillars
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.visionMission.vision.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-luxury-light">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* MISSION CARD */}
          <Reveal
            delay={0.12}
            className="glass-panel glass-panel-hover p-8 sm:p-10 rounded-3xl border-gold-500/30 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-gold-500/10 rounded-full blur-2xl group-hover:bg-gold-500/15 transition-all" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-colors duration-300">
                  <Flag className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold px-3 py-1 rounded bg-luxury-950 border border-gold-500/20">
                  Execution Mandate
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light mb-4">
                {PORTFOLIO_DATA.visionMission.mission.title}
              </h3>

              <div className="p-5 rounded-2xl bg-luxury-950/70 border-l-4 border-gold-400 border-y border-r border-gold-500/15 mb-6">
                <p className="font-serif italic text-base sm:text-lg text-gold-200 leading-relaxed">
                  &ldquo;{PORTFOLIO_DATA.visionMission.mission.quote}&rdquo;
                </p>
              </div>
            </div>

            {/* Strategic Pillars of Mission */}
            <div className="pt-6 border-t border-luxury-800 space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 block mb-2">
                Mission Execution Commitments
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.visionMission.mission.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-luxury-light">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>

        {/* Institution Builder Code of Honour */}
        <Reveal delay={0.14} className="glass-panel p-6 sm:p-8 rounded-2xl border-gold-500/20 bg-gradient-to-r from-luxury-950 via-luxury-900 to-luxury-950 text-center">
          <p className="font-serif italic text-lg sm:text-xl text-gold-300 max-w-3xl mx-auto leading-relaxed">
            &ldquo;We do not measure our triumph merely by transaction volume, but by the strength of institutions built, employment created, and the enduring trust earned across India.&rdquo;
          </p>
          <p className="text-xs font-semibold text-luxury-muted uppercase tracking-widest mt-3">
            — Rahul Sharad Dhakne | Institution Builder
          </p>
        </Reveal>

      </div>
    </section>
  );
}
