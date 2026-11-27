"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Sparkles,
  Landmark,
  Rocket,
  Handshake,
  ShieldCheck,
  Compass,
  ArrowRight,
  CheckCircle2,
  PieChart,
  BarChart3,
  Globe2,
  Target,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const STRATEGIC_PILLARS = [
  {
    number: "01",
    id: "finance",
    title: "Financial Services & Credit Architecture",
    badge: "Capital Accessibility",
    icon: TrendingUp,
    headline: "Unlocking Formal Credit for India's 63+ Million MSMEs",
    analysis:
      "MSMEs constitute the backbone of India's GDP, employment, and exports. Yet, millions face persistent friction in securing timely credit from legacy institutions due to bureaucratic delays and rigid collateral norms. Through Shreya Loans & Finance, our strategic thesis is to act as disciplined debt facilitators — structuring working capital, property-backed loans, and institutional debt with rapid turnaround, transparent advisory, and structured underwriting.",
    keyVectors: [
      "Working capital optimization for manufacturing and trade clusters",
      "Collateral-efficient Loans Against Property (LAP) unlocking trapped real estate liquidity",
      "Specialized credit lines for hospitality, schools, and private health infrastructure",
      "Financial literacy and balance sheet optimization for regional entrepreneurs",
    ],
    metric: "9+ Loan Verticals",
  },
  {
    number: "02",
    id: "manufacturing",
    title: "LED Manufacturing & Infrastructure Modernization",
    badge: "Make In India",
    icon: Sparkles,
    headline: "Engineering High-Efficiency Industrial Luminaires",
    analysis:
      "As India modernizes expressways, smart cities, and industrial corridors, lighting infrastructure is transitioning from passive illumination to intelligent, energy-saving assets. Lambodar LightCrafters India is strategically established in Chhatrapati Sambhajinagar to design, die-cast, and assemble luminaires that cut municipal energy bills by up to 60% while surviving extreme Indian voltage and weather fluctuations.",
    keyVectors: [
      "Heavy-duty ADC12 aluminum die-cast housings with 50,000+ hour operational life",
      "Integrated 10kV to 20kV surge protection against grid spikes",
      "High luminous efficacy (>140 lm/W) reducing national kilowatt-hour consumption",
      "IoT-ready street lighting supporting smart city Central Management Systems (CMS)",
    ],
    metric: "140+ lm/W Efficacy",
  },
  {
    number: "03",
    id: "public-infrastructure",
    title: "Government & Public-Sector Contracts",
    badge: "Institutional Trust",
    icon: Landmark,
    headline: "Executing Public Works with Flawless Governance & Compliance",
    analysis:
      "Government tenders demand uncompromising adherence to technical specifications, BIS safety norms, and strict project timelines. Our strategic focus centers on partnering with State PWD departments, Municipal Corporations, and MIDC industrial estates to deliver turn-key roadway and area illumination projects backed by photometric lux audits and dependable multi-year warranties.",
    keyVectors: [
      "Rigorous compliance with BIS (IS 10322 & IS 16102) safety standards",
      "Dialux photometric simulation reports provided for every highway and junction tender",
      "Statewide delivery capability with localized maintenance response",
      "Transparent tender bidding with zero compromise on raw material quality",
    ],
    metric: "100% BIS Compliant",
  },
  {
    number: "04",
    id: "ecosystem-building",
    title: "Grassroots Entrepreneurship & Employment Generation",
    badge: "Economic Impact",
    icon: Rocket,
    headline: "Industrializing Tier-2 Hubs & Creating Sustainable Careers",
    analysis:
      "True national growth occurs when commercial activity decentralizes beyond Tier-1 metros. By basing our corporate and manufacturing headquarters in Chhatrapati Sambhajinagar, Maharashtra, we cultivate local technical talent, train youth in precision electronics assembly, and mentor budding business owners on financial discipline and market penetration.",
    keyVectors: [
      "Direct technical training in electronic testing, soldering, and photometric audit",
      "Vendor development for regional packaging, logistics, and metal stamping suppliers",
      "Mentoring early-stage founders on unit economics and avoiding cash-burning traps",
      "Building a self-sustaining entrepreneurial ecosystem in Marathwada",
    ],
    metric: "1,000+ Target Jobs",
  },
  {
    number: "05",
    id: "capital-allocation",
    title: "Strategic Capital Allocation & Risk Management",
    badge: "Long-Range Compounding",
    icon: Handshake,
    headline: "Building Resilient Balance Sheets for Multi-Decade Longevity",
    analysis:
      "Rapid growth without risk controls leads to fragility. Rahul Sharad Dhakne's background in BBA Finance from MGM University dictates that every venture reinvests operating cashflows into productive assets, maintains liquidity buffers, and diversifies risk across counter-cyclical sectors (credit advisory + capital goods manufacturing).",
    keyVectors: [
      "Conservative leverage with strict cashflow-matching debt maturities",
      "Reinvestment of retained earnings into modern automated SMT assembly lines",
      "Joint venture syndications with institutional equity and debt partners",
      "Generational mindset rejecting speculative fads in favor of enduring value",
    ],
    metric: "Multi-Decade Horizon",
  },
];

const STRATEGIC_HORIZON = [
  {
    phase: "Phase 1: 2025 – 2026",
    title: "Regional Consolidation & Quality Leadership",
    goals: [
      "Consolidate market leadership across Maharashtra in MSME debt syndication.",
      "Achieve full-capacity production of smart street and floodlights at the Sambhajinagar plant.",
      "Expand direct banking correspondent tie-ups to 15+ nationalized banks and tier-1 NBFCs.",
    ],
  },
  {
    phase: "Phase 2: 2027 – 2028",
    title: "Multi-State Expansion & Automated Assembly",
    goals: [
      "Establish regional distribution hubs across Gujarat, Madhya Pradesh, and Karnataka.",
      "Introduce automated optical pick-and-place lines and robotic luminaire sealing.",
      "Launch specialized green-energy loan syndication for commercial solar installations.",
    ],
  },
  {
    phase: "Phase 3: 2029 – 2030",
    title: "National Prominence & Institutional Benchmark",
    goals: [
      "Surpass 1,000 direct and indirect jobs across financial and manufacturing operations.",
      "Attain recognized national brand stature for Lambodar LightCrafters in municipal tenders.",
      "Form an institutional foundation dedicated to funding educational scholarships for underprivileged youth in Maharashtra.",
    ],
  },
];

export default function StrategicFocusPage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Economic Blueprint & Strategy"
        titlePrefix="Strategic"
        titleHighlight="Business Focus"
        titleSuffix="&amp; Market Thesis"
        description="A multi-sector perspective uniting corporate financial architecture with industrial LED manufacturing to capitalize on India's infrastructure modernization."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Strategic Focus" },
        ]}
        icon={Target}
        stats={[
          { label: "Strategic Pillars", value: "5", sub: "Core Vectors of Growth" },
          { label: "Geographic Hub", value: "Maharashtra", sub: "Pan-India Outreach" },
          { label: "Vision Horizon", value: "2030", sub: "Multi-Decade Scale" },
          { label: "Core Methodology", value: "Governance", sub: "Cashflow-First Discipline" },
        ]}
      />

      {/* Macro Economic Thesis Section */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
                <Globe2 className="w-3.5 h-3.5" />
                <span>The Macro Outlook</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-light leading-tight">
                Capitalizing on India&apos;s <span className="text-gold-gradient">$5 Trillion</span> Economic Ambition
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-luxury-muted leading-relaxed">
                <p>
                  India is undergoing a once-in-a-generation economic transformation. Accelerating urbanization, massive national highway expansions, and the digitization of financial infrastructure are opening unprecedented opportunities for disciplined, well-governed institutions.
                </p>
                <p>
                  Our strategic blueprint operates on a balanced dual-engine framework: Providing the <strong>liquidity and debt advisory</strong> that fuels small and medium enterprises, while simultaneously establishing the <strong>domestic manufacturing capacity</strong> required to illuminate smart cities, expressways, and factories across the nation.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/ventures"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle transition-all duration-300"
                >
                  <span>Explore Operational Ventures</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl("Hello Rahul Sharad Dhakne, I would like to discuss strategic business collaboration.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-900 hover:bg-luxury-800 border border-gold-500/30 hover:border-gold-400 transition-all duration-300"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Strategic Partnership Inquiry</span>
                </a>
              </div>
            </Reveal>

            {/* Right: Key Economic Pillars Highlight */}
            <Reveal className="lg:col-span-5">
              <div className="p-8 rounded-3xl bg-luxury-900/80 border border-gold-500/30 space-y-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <h3 className="font-serif text-2xl font-bold text-luxury-light">
                  Strategic Operating Principles
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-luxury-muted">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <p><strong className="text-luxury-light">Counter-Cyclical Synergies:</strong> Credit advisory provides consistent fee income; manufacturing builds compounding physical asset value.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <p><strong className="text-luxury-light">Zero Speculation:</strong> Rejecting vanity valuations; every initiative is backed by real unit economics and predictable debt servicing.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <p><strong className="text-luxury-light">Tier-2/3 Industrialization:</strong> Anchored in Chhatrapati Sambhajinagar to lower overhead costs while empowering local engineering talent.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-luxury-950/80 border border-luxury-800 text-xs font-mono text-gold-300 flex items-center justify-between">
                  <span>Long-Range Outlook:</span>
                  <span className="font-bold">2025 — 2030 Roadmap</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 5 Deep-Dive Strategic Pillars */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Core Verticals
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              5 Pillars of the <span className="text-gold-gradient">Enterprise Blueprint</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              Detailed structural analysis of the core sectors Rahul Sharad Dhakne is building and scaling.
            </p>
          </Reveal>

          <div className="space-y-10">
            {STRATEGIC_PILLARS.map((p, idx) => {
              const PillarIcon = p.icon;
              return (
                <Reveal key={p.id} delay={idx * 0.08}>
                  <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/80 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-luxury-800 pb-5">
                      <div className="flex items-center space-x-3.5">
                        <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                          <PillarIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-gold-400 uppercase tracking-wider block">
                            Pillar {p.number} • {p.badge}
                          </span>
                          <h3 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                            {p.title}
                          </h3>
                        </div>
                      </div>

                      <span className="px-3.5 py-1.5 rounded-full bg-luxury-950 border border-gold-500/30 text-xs font-mono font-bold text-gold-300">
                        {p.metric}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-serif text-lg font-semibold text-champagne-light">
                        {p.headline}
                      </h4>
                      <p className="text-sm text-luxury-muted leading-relaxed">
                        {p.analysis}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-luxury-800/80">
                      <span className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold block mb-3">
                        Key Execution Vectors:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-luxury-muted">
                        {p.keyVectors.map((v) => (
                          <div key={v} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                            <span>{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Strategic Roadmap to 2030 */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Multi-Year Phasing
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The 2025 – 2030 <span className="text-gold-gradient">Expansion Horizon</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              Clear, sequenced milestones designed to transition our operations from regional Maharashtra prominence to national benchmark status.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STRATEGIC_HORIZON.map((h, idx) => (
              <Reveal key={h.phase} delay={idx * 0.1}>
                <div className="p-8 rounded-3xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-5 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-xs font-mono font-bold text-gold-400 uppercase tracking-widest px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 inline-block">
                      {h.phase}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-luxury-light">
                      {h.title}
                    </h3>
                    <ul className="space-y-3 text-xs sm:text-sm text-luxury-muted">
                      {h.goals.map((g) => (
                        <li key={g} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-luxury-800/80 font-mono text-[11px] text-luxury-muted">
                    Execution Metric: Verified Milestones
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Floating Action Buttons */}
      <FloatingActions />

      {/* Printable Executive Profile Modal */}
      <ExecutiveProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </main>
  );
}
