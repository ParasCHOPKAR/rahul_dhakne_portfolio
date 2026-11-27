"use client";

import Image from "next/image";
import {
  GraduationCap,
  Target,
  Users,
  Compass,
  CheckCircle2,
  Quote,
  BarChart3,
  Award,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import SectionHeader from "@/components/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export default function AboutSection() {
  const pillars = [
    {
      title: "Opportunity Identification",
      desc: "Spotting real market frictions in capital deployment and infrastructure lighting where dependable supply and ethics create competitive advantage.",
      icon: Target,
    },
    {
      title: "Execution Over Ideation",
      desc: "Transforming strategic plans into daily operational milestones with obsessive quality control and speed of delivery.",
      icon: CheckCircle2,
    },
    {
      title: "Team Building & Empowerment",
      desc: "Nurturing capable local talent, decentralizing operational decision-making, and cultivating a culture of accountable ownership.",
      icon: Users,
    },
    {
      title: "Financial Discipline & Governance",
      desc: "Applying structured BBA Finance principles to ensure balance sheet resilience, healthy cash flow, and multi-decade longevity.",
      icon: BarChart3,
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-28 bg-luxury-950 overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="01"
          eyebrow="Executive Biography & Philosophy"
          icon={Compass}
          titlePrefix="About"
          titleHighlight="Rahul Sharad Dhakne"
        />

        {/* Core Narrative & Executive Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main Story (Left 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <Reveal className="space-y-5 text-base sm:text-lg text-luxury-muted leading-relaxed">
              <p className="text-luxury-light font-medium text-lg sm:text-xl border-l-2 border-gold-400 pl-5 py-3 pr-4 rounded-r-xl bg-luxury-900/50 italic">
                &ldquo;I believe entrepreneurship is not just about starting businesses. It is about identifying opportunities, solving problems, building teams and creating something that delivers lasting value.&rdquo;
              </p>
              <p>
                My journey is driven by ambition, continuous learning, financial discipline and the determination to build businesses with a long-term perspective. Rather than chasing short-lived trends, I focus on foundational sectors that anchor real economic progress: <strong>financial liquidity for businesses and MSMEs</strong>, and <strong>energy-efficient lighting infrastructure</strong> for India&apos;s cities and industries.
              </p>
              <p>
                Operating with deep roots in Chhatrapati Sambhajinagar, Maharashtra, and looking outward toward nationwide scaling, I bridge institutional rigor with grassroots market insight.
              </p>
            </Reveal>

            {/* 4 Foundational Pillars */}
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <StaggerItem
                    key={idx}
                    className="glass-panel glass-panel-hover p-5 rounded-xl flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-colors duration-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono text-luxury-muted/70">
                          0{idx + 1}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-luxury-light mb-1.5 group-hover:text-gold-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-luxury-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Academic Credential & Institutional Profile Card (Right 5 Cols) */}
          <Reveal
            delay={0.12}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border-gold-500/30 flex flex-col justify-between h-full">
              
              {/* Background watermark */}
              <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-gold-500/5 blur-2xl pointer-events-none" />

              <div>
                {/* Founder Portrait Strip */}
                <div className="flex items-center space-x-3.5 pb-5 mb-5 border-b border-gold-500/15">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-gold-400/40 bg-luxury-950 shadow-gold-subtle shrink-0">
                    <Image
                      src="/images/rahul-dhakne-portrait.jpg"
                      alt="Rahul Sharad Dhakne"
                      fill
                      sizes="56px"
                      className="object-cover object-[52%_0%] scale-[1.4] origin-[52.5%_4%]"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400">
                      Founder &amp; Managing Director
                    </span>
                    <h3 className="font-serif text-base font-bold text-champagne-light">
                      Rahul Sharad Dhakne
                    </h3>
                    <p className="text-[11px] text-luxury-muted">
                      Chhatrapati Sambhajinagar, Maharashtra
                    </p>
                  </div>
                </div>

                {/* Academic Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold-subtle text-luxury-950 font-bold">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                      Academic Foundation
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-luxury-light">
                      MGM University
                    </h3>
                  </div>
                </div>

                {/* Degree Specification */}
                <div className="p-4 rounded-xl bg-luxury-950/70 border border-gold-500/20 mb-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                        Degree Conferred
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-luxury-light mt-0.5">
                        Bachelor of Business Administration (BBA)
                      </h4>
                      <p className="text-xs font-semibold text-gold-300 mt-0.5">
                        Specialization: Finance
                      </p>
                    </div>
                    <Award className="w-5 h-5 text-gold-400 shrink-0 ml-2" />
                  </div>
                  <div className="mt-3 pt-3 border-t border-luxury-800 text-xs text-luxury-muted flex items-center justify-between">
                    <span>Chhatrapati Sambhajinagar, Maharashtra</span>
                    <span className="font-mono text-gold-400/90 font-medium">BBA – Finance</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed mb-6">
                  {PORTFOLIO_DATA.personal.education.description}
                </p>

                {/* Core Competencies from Finance */}
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gold-400 font-semibold mb-2">
                    Core Business Competencies
                  </p>
                  {[
                    "Financial Engineering & Working Capital Structuring",
                    "Asset-Backed Debt Advisory & Credit Risk Assessment",
                    "Industrial Manufacturing Supply Chain Governance",
                    "Cross-Enterprise Long-Term Capital Allocation",
                  ].map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-center space-x-2 text-xs text-luxury-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Motto Banner */}
              <div className="mt-8 pt-5 border-t border-gold-500/15">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-medium italic">
                  <Quote className="w-4 h-4 shrink-0" />
                  <span>&ldquo;Dream Big. Start Small. Think Long-Term. Execute Relentlessly.&rdquo;</span>
                </div>
              </div>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
