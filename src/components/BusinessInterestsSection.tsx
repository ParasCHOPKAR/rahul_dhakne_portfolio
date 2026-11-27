"use client";

import {
  Coins,
  Sparkles,
  Landmark,
  Rocket,
  Handshake,
  Layers,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import SectionHeader from "@/components/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export default function BusinessInterestsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Coins":
        return Coins;
      case "Sparkles":
        return Sparkles;
      case "Landmark":
        return Landmark;
      case "Rocket":
        return Rocket;
      case "Handshake":
        return Handshake;
      default:
        return Layers;
    }
  };

  return (
    <section id="interests" className="relative py-24 sm:py-28 bg-luxury-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="03"
          eyebrow="Strategic Growth Pillars"
          icon={Layers}
          titlePrefix="Strategic"
          titleHighlight="Business Interests"
          description="Focused on critical economic sectors that yield compounding returns, institutional resilience, and multi-generational impact."
        />

        {/* 5 Interconnected Strategic Cards */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.businessInterests.map((interest, idx) => {
            const Icon = getIcon(interest.icon);
            return (
              <StaggerItem
                key={interest.id}
                className={`glass-panel glass-panel-hover p-7 rounded-2xl flex flex-col justify-between group ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-2xl font-bold text-gold-500/35 group-hover:text-gold-400/85 tabular-nums transition-colors">
                      {interest.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-luxury-light mb-3 group-hover:text-gold-200 transition-colors">
                    {interest.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed mb-6">
                    {interest.description}
                  </p>
                </div>

                {/* Focus Points List */}
                <div className="pt-4 border-t border-luxury-800 space-y-2">
                  <p className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold mb-2">
                    Key Execution Areas
                  </p>
                  {interest.focusPoints.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-center space-x-2 text-xs text-luxury-light">
                      <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Synergy Narrative Box */}
        <Reveal delay={0.12} className="mt-12 glass-panel glass-panel-hover p-6 sm:p-8 rounded-2xl border-gold-500/25 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-bold text-luxury-light">
              Synergistic Industrial &amp; Capital Integration
            </h4>
            <p className="text-xs sm:text-sm text-luxury-muted max-w-3xl leading-relaxed">
              By aligning financial liquidity mechanisms with high-demand hardware manufacturing, our enterprise ecosystem develops internal capital efficiencies, supply chain advantages, and sustainable multi-market resilience.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 border border-gold-500/30 transition-colors"
          >
            <span>Discuss Strategic Synergies</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>

      </div>
    </section>
  );
}
