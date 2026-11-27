"use client";

import {
  Award,
  Shield,
  Lightbulb,
  Users,
  Hourglass,
  Layers,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import SectionHeader from "@/components/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export default function LeadershipSection() {
  const getPillarIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return Layers;
      case 1:
        return Lightbulb;
      case 2:
        return Users;
      case 3:
        return Shield;
      case 4:
        return Hourglass;
      case 5:
        return Sparkles;
      default:
        return Award;
    }
  };

  return (
    <section id="leadership" className="relative py-24 sm:py-28 bg-luxury-950 overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="05"
          eyebrow="Executive Governance & Mindset"
          icon={Award}
          titlePrefix="Leadership"
          titleHighlight="Philosophy"
          description="Six non-negotiable principles that shape how Rahul Sharad Dhakne builds companies, leads teams, and creates generational enterprise value."
        />

        {/* 6 Leadership Pillars Grid */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.leadershipPhilosophy.map((pillar, idx) => {
            const Icon = getPillarIcon(idx);

            return (
              <StaggerItem
                key={pillar.number}
                className="glass-panel glass-panel-hover p-7 rounded-2xl flex flex-col justify-between relative group border-gold-500/15 hover:border-gold-400/50 hover:-translate-y-1.5"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-gold-400/80 border border-gold-500/20 px-2.5 py-0.5 rounded-full bg-luxury-950">
                      PILLAR {pillar.number}
                    </span>
                  </div>

                  {/* Main Tenet Title */}
                  <h3 className="font-serif text-xl font-bold text-luxury-light mb-2 group-hover:text-gold-200 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-400 mb-3">
                    {pillar.essence}
                  </p>

                  <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed mb-6">
                    {pillar.elaboration}
                  </p>
                </div>

                {/* Bottom Action / Standard */}
                <div className="pt-4 border-t border-luxury-800">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-luxury-muted text-[11px] font-mono uppercase shrink-0">
                      Operational Tenet:
                    </span>
                    <span className="text-gold-300 font-medium text-right text-[11px]">
                      {pillar.actionPoint}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Motto Callout Banner */}
        <Reveal delay={0.14} className="mt-16 text-center">
          <div className="inline-block p-8 sm:p-10 rounded-3xl bg-radial-gold border border-gold-500/30 shadow-2xl max-w-4xl">
            <span className="text-[11px] uppercase tracking-widest text-gold-400 font-bold block mb-2 font-mono">
              THE CORE OPERATING CREED
            </span>
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-light">
              &ldquo;{PORTFOLIO_DATA.personal.motto}&rdquo;
            </p>
            <p className="text-xs text-luxury-muted mt-3 max-w-xl mx-auto leading-relaxed">
              A commitment to disciplined compounding, structured risk assessment, and creating value that stands resilient through market cycles.
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
