"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Target,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Users,
  Award,
  ArrowRight,
  CheckCircle2,
  Building,
  HeartHandshake,
  Lightbulb,
  Briefcase,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const INSTITUTION_CORNERSTONES = [
  {
    number: "01",
    title: "Institutional Governance & Absolute Transparency",
    badge: "Fiduciary Discipline",
    icon: ShieldCheck,
    description:
      "A business can be built by a single individual; an enduring institution is built on systems, standardized standard operating procedures (SOPs), transparent financial audits, and strict regulatory compliance. We structure every entity so that governance precedes expansion.",
    keyActions: [
      "Zero tolerance for opaque accounting or unverified balance sheets",
      "Statutory compliance aligned with RBI norms (finance) and BIS standards (lighting)",
      "Independent multi-tier auditing and risk management oversight",
    ],
  },
  {
    number: "02",
    title: "Operational Rigor & Technological Integration",
    badge: "Execution Velocity",
    icon: Lightbulb,
    description:
      "Vision without operational precision is merely hallucination. We invest relentlessly in automated electronic testing, photometric simulation software, ERP-backed inventory workflows, and swift loan underwriting algorithms.",
    keyActions: [
      "Precision SMT and automated die-cast sealing for zero-defect LED assembly",
      "Real-time CRM tracking for instantaneous loan inquiry turnarounds",
      "Continuous cycle-time reduction in customer onboarding and order dispatch",
    ],
  },
  {
    number: "03",
    title: "Human Capital & Culture of Ownership",
    badge: "People First",
    icon: Users,
    description:
      "An enterprise is only as extraordinary as the minds that operate it. We cultivate a culture where team members are treated as stakeholders, given autonomous decision-making power, and rewarded for disciplined problem-solving.",
    keyActions: [
      "Structured apprenticeships and technical skilling for youth in Chhatrapati Sambhajinagar",
      "Decentralized operational authority backed by clear KPIs",
      "Meritocratic career advancement based strictly on measurable contribution",
    ],
  },
  {
    number: "04",
    title: "Generational Socio-Economic Impact",
    badge: "Legacy & Society",
    icon: HeartHandshake,
    description:
      "True commercial success must compound value for society. By financing local businesses and lighting public infrastructure, we directly spur commerce, reduce municipal carbon footprints, and create sustainable livelihoods across Tier-2 and Tier-3 India.",
    keyActions: [
      "Direct reduction in municipal power bills via 140+ lm/W LED fixtures",
      "Formal credit access preventing small merchants from falling into debt traps",
      "Long-term educational sponsorship programs for underprivileged students",
    ],
  },
];

const TARGET_GOALS_2030 = [
  {
    metric: "1,000+",
    label: "Direct & Indirect Jobs",
    detail: "Cultivating skilled technical, manufacturing, and financial advisory talent in Maharashtra and partner states.",
  },
  {
    metric: "10,000+",
    label: "MSMEs & Borrowers Funded",
    detail: "Providing structured working capital and commercial loans to unlock enterprise growth across India.",
  },
  {
    metric: "500,000+",
    label: "LED Luminaires Deployed",
    detail: "Illuminating highways, smart cities, and industrial complexes with energy-efficient domestic technology.",
  },
  {
    metric: "15+ States",
    label: "Pan-India Operational Footprint",
    detail: "Expanding regional service desks and lighting distribution corridors across northern, western, and southern India.",
  },
];

export default function VisionMissionPage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Institutional Purpose & Roadmap"
        titlePrefix="Vision 2030 &amp;"
        titleHighlight="Core Mission"
        titleSuffix="— Building Generational Value"
        description="To establish enduring, professionally governed business institutions that create meaningful employment, democratize credit for entrepreneurs, and illuminate India's infrastructure."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Vision & Mission" },
        ]}
        icon={Compass}
        stats={[
          { label: "Long-Term Horizon", value: "2030", sub: "Strategic Roadmapping" },
          { label: "Target Employment", value: "1,000+", sub: "Direct & Indirect Jobs" },
          { label: "MSMEs Empowered", value: "10,000+", sub: "Structured Credit Access" },
          { label: "LED Deployment", value: "500,000+", sub: "Pan-India Installations" },
        ]}
      />

      {/* Vision & Mission Core Declarations */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Vision Card */}
            <Reveal>
              <div className="p-8 sm:p-12 rounded-3xl bg-luxury-900/80 border border-gold-500/30 space-y-6 h-full flex flex-col justify-between relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
                    <Target className="w-3.5 h-3.5" />
                    <span>The Grand Vision</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-luxury-light">
                    Building Institutions That Outlast Generations
                  </h2>

                  <blockquote className="border-l-2 border-gold-400 pl-4 py-1 italic font-serif text-lg text-gold-300">
                    &ldquo;{PORTFOLIO_DATA.visionMission.vision.quote}&rdquo;
                  </blockquote>

                  <p className="text-sm text-luxury-muted leading-relaxed">
                    Our vision is not defined by rapid valuation multiples or short-term speculative hype. It is defined by establishing self-sustaining institutions with a presence across India — enterprises where corporate governance, reliable supply chains, and customer trust compound value for decades.
                  </p>
                </div>

                <div className="pt-6 border-t border-luxury-800 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold block">
                    Key Vision Commitments:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-luxury-muted">
                    {PORTFOLIO_DATA.visionMission.vision.highlights.map((h) => (
                      <div key={h} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Mission Card */}
            <Reveal delay={0.1}>
              <div className="p-8 sm:p-12 rounded-3xl bg-luxury-900/80 border border-gold-500/30 space-y-6 h-full flex flex-col justify-between relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-tilak/10 rounded-full blur-3xl pointer-events-none" />
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
                    <Compass className="w-3.5 h-3.5" />
                    <span>The Daily Mission</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-luxury-light">
                    Disciplined Execution Over Speculation
                  </h2>

                  <blockquote className="border-l-2 border-gold-400 pl-4 py-1 italic font-serif text-lg text-gold-300">
                    &ldquo;{PORTFOLIO_DATA.visionMission.mission.quote}&rdquo;
                  </blockquote>

                  <p className="text-sm text-luxury-muted leading-relaxed">
                    Our mission guides our day-to-day decisions on the ground: Identifying real bottlenecks in the market, building resilient teams, manufacturing products that exceed engineering benchmarks, and delivering advisory services with absolute integrity.
                  </p>
                </div>

                <div className="pt-6 border-t border-luxury-800 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold block">
                    Key Mission Drivers:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-luxury-muted">
                    {PORTFOLIO_DATA.visionMission.mission.highlights.map((h) => (
                      <div key={h} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* The 4 Cornerstones of Institution Building */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Structural Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The 4 Cornerstones of <span className="text-gold-gradient">Institution Building</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              How we differentiate a fleeting business from an enduring, multi-generational institution.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INSTITUTION_CORNERSTONES.map((c) => {
              const Icon = c.icon;
              return (
                <StaggerItem key={c.number}>
                  <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/70 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-5 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-luxury-950 border border-gold-500/25 text-gold-300 font-bold">
                          {c.number} • {c.badge}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                        {c.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                        {c.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-luxury-800/80 space-y-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-semibold block">
                        Core Mechanisms:
                      </span>
                      <ul className="space-y-1.5 text-xs text-luxury-muted">
                        {c.keyActions.map((act) => (
                          <li key={act} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <SectionDivider />

      {/* Quantitative Targets: 2030 Dashboard */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Measurable Impact
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              Vision 2030 <span className="text-gold-gradient">Impact Dashboard</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              Tangible socioeconomic targets committed to by Rahul Sharad Dhakne across the next five years.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TARGET_GOALS_2030.map((g, idx) => (
              <Reveal key={g.label} delay={idx * 0.08}>
                <div className="p-8 rounded-3xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-3 h-full flex flex-col justify-between group">
                  <div className="space-y-2">
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-champagne-light group-hover:text-gold-300 transition-colors">
                      {g.metric}
                    </div>
                    <h3 className="font-mono text-xs font-bold text-gold-400 uppercase tracking-wider">
                      {g.label}
                    </h3>
                  </div>

                  <p className="text-xs text-luxury-muted leading-relaxed pt-3 border-t border-luxury-800">
                    {g.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Personal Pledge */}
      <section className="py-20 bg-luxury-900/50 border-t border-gold-500/20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="p-8 sm:p-12 rounded-3xl bg-luxury-950/80 border border-gold-500/30 space-y-6 relative overflow-hidden shadow-2xl">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                The Founder&apos;s Personal Pledge
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light">
                &ldquo;Dream Big. Start Small. Think Long-Term. Execute Relentlessly.&rdquo;
              </h3>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-luxury-muted leading-relaxed font-sans">
              <p>
                &ldquo;India is my homeland and my greatest inspiration. I believe that building ethical, robust commercial institutions in Maharashtra and scaling them nationally is the most powerful way I can contribute to this great country.
              </p>
              <p>
                Whether assisting an entrepreneur with critical loan structuring through Shreya Loans, or manufacturing reliable lighting luminaires at Lambodar LightCrafters that keep our highway drivers safe, every endeavor will remain anchored in integrity, humility, and relentless execution.&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-luxury-800/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-serif font-bold text-luxury-light text-base">
                  Rahul Sharad Dhakne
                </p>
                <p className="text-xs text-gold-400 font-mono">
                  Founder &amp; Institution Builder • Chhatrapati Sambhajinagar
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Link
                  href="/leadership"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-luxury-900 hover:bg-luxury-800 text-xs font-semibold text-gold-300 border border-gold-500/30 transition-colors"
                >
                  <span>Explore Leadership Pillars</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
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
