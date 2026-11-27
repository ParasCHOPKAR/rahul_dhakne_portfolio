"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  HelpCircle,
  MapPin,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Briefcase,
  Users,
  Compass,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const CAREER_MILESTONES = [
  {
    year: "2018 – 2021",
    phase: "Academic Rigor & Analytical Foundations",
    title: "Bachelor of Business Administration (Finance) at MGM University",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    description:
      "Undertook comprehensive academic training in Corporate Financial Management, Capital Allocation, Working Capital Budgeting, and Risk Mitigation. Developed the quantitative and structural frameworks that underpin all subsequent enterprise ventures.",
    keyTakeaway: "Mastery of enterprise balance sheet health and risk-adjusted capital distribution.",
    icon: GraduationCap,
  },
  {
    year: "2021",
    phase: "Enterprise Inception",
    title: "Founding Shreya Loans & Finance",
    location: "Maharashtra, India",
    description:
      "Identified critical credit accessibility bottlenecks faced by regional entrepreneurs, retail merchants, and MSMEs. Established Shreya Loans & Finance as a disciplined credit advisory and financial facilitation firm focused on transparent, structured lending.",
    keyTakeaway: "Direct access to formal banking capital for previously underserved commercial businesses.",
    icon: TrendingUp,
  },
  {
    year: "2022 – 2023",
    phase: "Vertical Expansion",
    title: "Scaling Shreya Loans to 9+ Dedicated Lending Verticals",
    location: "Regional Expansion",
    description:
      "Diversified financing capabilities across retail mortgages, loans against property (LAP), revolving overdraft facilities (OD/CC), hospitality development funding, and institutional education infrastructure loans. Formed strategic alliances with leading NBFCs and nationalized banks.",
    keyTakeaway: "Built a reputation for zero-friction advisory and high sanction velocity.",
    icon: Briefcase,
  },
  {
    year: "2023",
    phase: "Industrial Diversification",
    title: "Inception of Lambodar LightCrafters India",
    location: "Manufacturing Hub, Maharashtra",
    description:
      "Ventured into industrial manufacturing with a state-of-the-art LED lighting fabrication unit in Chhatrapati Sambhajinagar. Focused on engineering high-efficiency, surge-protected luminaires designed specifically for India’s power grids, municipal highways, and industrial warehouses.",
    keyTakeaway: "Bridging financial engineering with domestic industrial production under 'Make in India'.",
    icon: Sparkles,
  },
  {
    year: "2024 – 2026",
    phase: "Institutional Maturity",
    title: "Municipal Tenders, Smart Cities & Pan-India Scale",
    location: "National Outreach",
    description:
      "Successfully executed government, urban local body, and commercial lighting contracts. Integrated smart IoT-enabled lighting controls, high-power floodlights for stadiums, and architectural panels for corporate parks while expanding loan syndication to institutional borrowers.",
    keyTakeaway: "Proven dual-engine operational excellence across credit advisory and industrial manufacturing.",
    icon: ShieldCheck,
  },
  {
    year: "2026 – 2030",
    phase: "Generational Horizon",
    title: "Vision 2030: Building India's Resilient Institutions",
    location: "Pan-India Expansion",
    description:
      "Targeting 1,000+ direct and indirect jobs, extending capital access to over 10,000 MSMEs, and deploying over 500,000 energy-efficient LED luminaires across urban and rural infrastructure corridors.",
    keyTakeaway: "Creating generational, self-sustaining institutions that outlast individuals.",
    icon: Compass,
  },
];

const EXECUTIVE_PILLARS = [
  {
    number: "01",
    title: "Financial Governance First",
    summary:
      "Every venture begins with balance sheet discipline, predictable cash flows, and transparent accounting. Speculation is rejected in favor of sustainable, compounding value.",
  },
  {
    number: "02",
    title: "Execution Velocity",
    summary:
      "Ideas remain theoretical until validated by relentless on-ground execution. We emphasize quick turnaround times, proactive problem resolution, and metric-driven operations.",
  },
  {
    number: "03",
    title: "Empowering Local Ecosystems",
    summary:
      "Economic vitality thrives when Tier-2 and Tier-3 hubs are industrialized. Both our financing advisory and LED production are rooted in cultivating regional Maharashtra talent and manufacturing prowess.",
  },
  {
    number: "04",
    title: "Uncompromising Integrity",
    summary:
      "Reputation is our greatest asset. Whether dealing with individual loan applicants, corporate CFOs, or municipal tender authorities, transparency and commitment are non-negotiable.",
  },
];

const FAQS = [
  {
    q: "What is Rahul Sharad Dhakne's entrepreneurial background?",
    a: "Rahul Sharad Dhakne is a business leader and founder based in Chhatrapati Sambhajinagar, Maharashtra. He holds a BBA in Finance from MGM University and is the founder of two flagship enterprises: Shreya Loans & Finance (credit advisory & MSME financing) and Lambodar LightCrafters India (industrial & municipal LED manufacturing).",
  },
  {
    q: "How does his academic background in Finance influence his businesses?",
    a: "His rigorous training at MGM University in Corporate Financial Management, Capital Allocation, and Risk Mitigation provides the analytical foundation for structuring low-risk, high-velocity debt solutions at Shreya Loans, while ensuring lean manufacturing economics and capital prudence at Lambodar LightCrafters.",
  },
  {
    q: "What are the core capabilities of Shreya Loans & Finance?",
    a: "Shreya Loans & Finance provides end-to-end loan advisory across 9+ verticals including Business Loans, MSME Funding, Home Loans, Loans Against Property (LAP), Overdraft/Cash Credit facilities, Car Loans, Hospitality Financing, and Educational Institution Infrastructure funding.",
  },
  {
    q: "What makes Lambodar LightCrafters India distinctive in the lighting sector?",
    a: "Lambodar LightCrafters India manufactures industrial-grade, surge-protected LED luminaires engineered for tough Indian electrical and climatic conditions. Products range from 30W–250W street lights to 500W+ stadium floodlights, all meeting stringent BIS and municipal tender criteria with high luminous efficacy (140+ lm/W).",
  },
  {
    q: "How can businesses or institutions collaborate with Rahul Sharad Dhakne?",
    a: "Rahul welcomes inquiries regarding institutional debt structuring, municipal/commercial lighting contracts, joint venture expansions, and speaking engagements. Inquiries can be submitted directly via the Contact portal or via official WhatsApp at +91 93259 53398.",
  },
];

export default function AboutPage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Executive Biography & Journey"
        titlePrefix="About"
        titleHighlight="Rahul Sharad Dhakne"
        titleSuffix="— Founder & Institution Builder"
        description="Dedicated to building resilient, sustainable enterprises in financial services and infrastructure-grade LED manufacturing that create generational value for India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Rahul Sharad Dhakne" },
        ]}
        icon={Users}
        stats={[
          { label: "Flagship Ventures", value: "2", sub: "Finance & Manufacturing" },
          { label: "Financing Verticals", value: "9+", sub: "MSME, Retail & Institutions" },
          { label: "Industrial LED Lines", value: "8+", sub: "Govt & Commercial Grade" },
          { label: "Headquarters", value: "Maharashtra", sub: "Chhatrapati Sambhajinagar" },
        ]}
      />

      {/* Section 1: Executive Portrait & Personal Biography */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Executive Portrait with Tilak & Formal Suit */}
            <Reveal className="lg:col-span-5">
              <div className="relative group">
                {/* Decorative border frame with warm gold glow */}
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-gold-600/30 via-tilak/20 to-gold-400/20 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden border border-gold-400/40 shadow-2xl bg-espresso">
                  <Image
                    src="/images/rahul-dhakne-portrait.jpg"
                    alt="Rahul Sharad Dhakne — Entrepreneur, Founder & Business Leader"
                    width={700}
                    height={850}
                    priority
                    className="w-full h-auto object-cover object-top filter brightness-[0.98] contrast-[1.03] group-hover:scale-102 transition-transform duration-700"
                  />
                  {/* Subtle photo scrim & status pill */}
                  <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-luxury-950 via-luxury-950/80 to-transparent">
                    <div className="flex items-center space-x-2 text-[11px] font-mono text-gold-300">
                      <span className="w-2 h-2 rounded-full bg-tilak animate-pulse" />
                      <span className="font-semibold uppercase tracking-wider">
                        Executive Desk • Chhatrapati Sambhajinagar
                      </span>
                    </div>
                    <p className="text-sm font-serif font-bold text-luxury-light mt-1">
                      Rahul Sharad Dhakne
                    </p>
                    <p className="text-xs text-luxury-muted">
                      Founder, Shreya Loans &amp; Finance | Lambodar LightCrafters India
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Executive Narrative & Academic Pedigree */}
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
                <Compass className="w-3.5 h-3.5" />
                <span>The Institution Builder&apos;s Ethos</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light leading-snug">
                Building Enterprises with <span className="text-gold-gradient">Financial Discipline</span> &amp; Long-Term Vision
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-luxury-muted leading-relaxed">
                <p>
                  I believe entrepreneurship is not merely about launching commercial ventures; it is about recognizing deep-seated societal challenges, designing resilient business models, and building institutions that stand the test of time.
                </p>
                <p>
                  Rooted in Maharashtra and driven by an unwavering dedication to India&apos;s economic growth, my journey combines rigorous financial governance with industrial manufacturing excellence. Through Shreya Loans &amp; Finance, we bridge the vital credit gap for budding entrepreneurs and MSMEs. Through Lambodar LightCrafters India, we manufacture world-class, energy-efficient LED luminaires that light up India&apos;s highways, smart cities, and factories.
                </p>
              </div>

              {/* Education Card Highlight */}
              <div className="p-6 rounded-2xl bg-luxury-900/80 border border-gold-500/30 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />
                <div className="flex items-center space-x-3 text-gold-400">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-gold-300" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-luxury-light">
                      Bachelor of Business Administration (BBA) – Finance
                    </h3>
                    <p className="text-xs text-gold-400 font-mono">
                      MGM University • Chhatrapati Sambhajinagar, Maharashtra
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                  Specialized in Corporate Financial Management, Enterprise Capital Allocation, and Credit Risk Modeling. This academic foundation ensures that every enterprise under the RSD umbrella operates on sound solvency, structured cash flows, and transparent governance.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(true)}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-300"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Executive Profile Sheet</span>
                </button>

                <a
                  href={buildWhatsAppUrl("Hello Rahul Sharad Dhakne, I would like to schedule an executive discussion.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-900 hover:bg-luxury-800 border border-gold-500/30 hover:border-gold-400 transition-all duration-300"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Direct WhatsApp Consultation</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: Comprehensive Career Timeline & Milestones */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block font-semibold">
              Chronology &amp; Strategic Evolution
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The Journey of an <span className="text-gold-gradient">Institution Builder</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              From academic mastery in financial management to pioneering credit advisory and domestic high-tech manufacturing across India.
            </p>
          </Reveal>

          <div className="relative border-l border-gold-500/25 ml-4 sm:ml-32 md:ml-40 space-y-12">
            {CAREER_MILESTONES.map((item, index) => {
              const MilestoneIcon = item.icon;
              return (
                <Reveal key={item.year} delay={index * 0.1} className="relative pl-8 sm:pl-12 group">
                  {/* Floating Date Marker on the Left */}
                  <div className="hidden sm:block absolute -left-36 top-1 text-right w-28">
                    <span className="font-mono text-xs font-bold text-gold-300 block">
                      {item.year}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-luxury-muted block">
                      {item.phase}
                    </span>
                  </div>

                  {/* Bullet Node */}
                  <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-luxury-950 border-2 border-gold-400 flex items-center justify-center text-gold-300 shadow-gold-subtle group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-all duration-300">
                    <MilestoneIcon className="w-4 h-4" />
                  </div>

                  {/* Content Card */}
                  <div className="p-6 sm:p-8 rounded-2xl bg-luxury-900/80 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-3 shadow-lg">
                    <div className="sm:hidden font-mono text-xs font-bold text-gold-300">
                      {item.year} • {item.phase}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-bold text-luxury-light group-hover:text-gold-300 transition-colors">
                        {item.title}
                      </h3>
                      <span className="inline-flex items-center space-x-1 text-[11px] font-mono text-luxury-muted">
                        <MapPin className="w-3 h-3 text-gold-400" />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 border-t border-luxury-800/80 flex items-start space-x-2 text-xs text-gold-300/90 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{item.keyTakeaway}</span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Core Personal Pillars */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block font-semibold">
              Guiding Operating Code
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              Core Principles of <span className="text-gold-gradient">Leadership &amp; Growth</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              The bedrock tenets that govern capital allocation, partnership selection, and operational decisions at RSD Enterprises.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXECUTIVE_PILLARS.map((p) => (
              <StaggerItem key={p.number}>
                <div className="p-8 rounded-2xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-4 h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 font-serif text-5xl font-bold text-gold-500/10 group-hover:text-gold-500/20 transition-colors">
                    {p.number}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center font-mono font-bold text-gold-400 text-sm">
                    {p.number}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-luxury-light group-hover:text-gold-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-luxury-muted leading-relaxed">
                    {p.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Comprehensive Frequently Asked Questions */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Inquiries &amp; Information</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
            <p className="text-sm text-luxury-muted">
              Key information regarding Rahul&apos;s background, advisory focus, and business leadership.
            </p>
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={faq.q} delay={idx * 0.05}>
                  <div className="rounded-2xl bg-luxury-900/80 border border-luxury-800 hover:border-gold-500/30 transition-all duration-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-serif text-base sm:text-lg font-semibold text-luxury-light hover:text-gold-300 transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gold-400 transition-transform duration-300 shrink-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-sm text-luxury-muted leading-relaxed border-t border-luxury-800/60">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Direct Subpage Call-to-Action */}
      <section className="py-20 relative overflow-hidden border-t border-gold-500/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <Reveal className="space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              Interested in <span className="text-gold-gradient">Collaborating or Partnering</span>?
            </h2>
            <p className="text-sm sm:text-base text-luxury-muted max-w-2xl mx-auto leading-relaxed">
              Explore how Shreya Loans &amp; Finance and Lambodar LightCrafters India can support your commercial financing or industrial infrastructure needs.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/ventures"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-300"
            >
              <span>Explore Flagship Ventures</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-900 hover:bg-luxury-850 border border-gold-500/30 hover:border-gold-400 transition-all duration-300"
            >
              <span>Contact Executive Office</span>
            </Link>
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
