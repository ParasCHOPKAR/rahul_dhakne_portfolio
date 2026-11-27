"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  BookOpen,
  Scale,
  BrainCircuit,
  Quote,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const LEADERSHIP_PILLARS_EXPANDED = [
  {
    number: "01",
    title: "Build Institutions, Not Just Businesses",
    essence: "Focus on systemic longevity over fleeting profits.",
    badge: "Longevity",
    elaboration:
      "A business can be temporary and dependent on individual opportunism; an institution is built on enduring systems, transparent governance, and standard operating procedures (SOPs) that flourish across generations. We prioritize organizational endurance over short-lived valuation spikes.",
    executiveRule: "Design every workflow and operational role so that it operates with total reliability without depending on any single personality.",
    keyPractices: [
      "Rigorous documentation of underwriting and production workflows",
      "Statutory compliance and financial audits conducted with institutional precision",
      "Multi-decade capital compounding mindset",
    ],
  },
  {
    number: "02",
    title: "Focus on Execution, Not Just Ideas",
    essence: "Execution is the true differentiator in enterprise.",
    badge: "Operational Rigor",
    elaboration:
      "Ideas are plentiful, but value is unlocked through relentless, disciplined implementation. We prioritize daily operational excellence, fast cycle-time turnaround in loan processing, precision assembly in luminaire manufacturing, and uncompromising follow-through on commitments.",
    executiveRule: "An average idea with flawless execution will always outperform a brilliant idea with sloppy execution.",
    keyPractices: [
      "Daily milestone tracking and performance reviews across both enterprises",
      "Immediate bottleneck diagnosis and root-cause resolution",
      "High operational velocity without sacrificing engineering quality",
    ],
  },
  {
    number: "03",
    title: "Develop People and Empower Teams",
    essence: "Great institutions are built by empowered minds.",
    badge: "People First",
    elaboration:
      "True leadership lies in creating an environment where individuals grow into leaders themselves. We delegate authority, nurture local technical talent in Chhatrapati Sambhajinagar, foster accountability, and celebrate collective achievements.",
    executiveRule: "Empower people with clear autonomy, transparent boundaries, and psychological safety to make decisions.",
    keyPractices: [
      "Mentorship and skill-upgrading for regional engineering and finance graduates",
      "Recognition and career advancement based purely on merit and dedication",
      "Encouraging constructive dissent to refine strategic decisions",
    ],
  },
  {
    number: "04",
    title: "Maintain Integrity & Professional Relationships",
    essence: "Reputation is the ultimate business capital.",
    badge: "Ethical Capital",
    elaboration:
      "Transparency, honesty, and honoring commitments are non-negotiable. Whether advising an entrepreneur on debt restructuring or fulfilling a municipal LED tender, we build relationships based on unflinching trust, clear contracts, and zero hidden clauses.",
    executiveRule: "Never compromise long-term integrity for short-term commercial expedience.",
    keyPractices: [
      "100% transparent fee structures and loan terms at Shreya Loans",
      "Exact compliance with certified raw materials (Osram/Lumileds/Meanwell) at Lambodar LightCrafters",
      "Open, candid communication with clients and partners at all stages",
    ],
  },
  {
    number: "05",
    title: "Think Beyond Short-Term Success",
    essence: "Decisions made with a multi-decade horizon.",
    badge: "Patience",
    elaboration:
      "We reject shortcuts that jeopardize sustainability. Strategic patience, capital preservation, and resilient infrastructure take precedence over momentary market exuberance. True institutions are built brick by brick, compounding through economic cycles.",
    executiveRule: "If a decision cannot be proudly defended ten years from today, it should not be made today.",
    keyPractices: [
      "Conservative balance sheet leverage and strict liquidity buffers",
      "Reinvestment of retained profits into productive capital assets",
      "Reluctance to chase speculative fads that lack real cash flows",
    ],
  },
  {
    number: "06",
    title: "Create Value That Lasts for Generations",
    essence: "A legacy of meaningful socio-economic contribution.",
    badge: "Generational Legacy",
    elaboration:
      "Every enterprise must uplift its stakeholders — creating sustainable jobs, supporting local commerce, reducing carbon emissions through clean LED technology, and contributing significantly to India's thriving economy.",
    executiveRule: "Measure success not merely by private balance sheets, but by the tangible opportunities unlocked for society.",
    keyPractices: [
      "Industrialization and job generation in Tier-2/3 Maharashtra regions",
      "Enabling MSMEs to cross the chasm from informal trade to formal enterprise",
      "Promoting clean energy adoption across public infrastructure",
    ],
  },
];

const THREE_LENS_FRAMEWORK = [
  {
    lens: "Lens 1",
    title: "Solvency & Downside Protection",
    question: "Does this decision protect our balance sheet and ensure absolute financial solvency even in an adverse market?",
    detail: "Trained in BBA Finance at MGM University, Rahul assesses risk first. Every investment must demonstrate resilience against economic downturns before upside potential is considered.",
  },
  {
    lens: "Lens 2",
    title: "Systemic Scalability",
    question: "Can this operation be executed repeatedly with zero drop in quality without depending on a single individual?",
    detail: "Processes must be codified into SOPs. Whether vetting a loan dossier or testing photometric luminaire drivers, reliability must be institutionalized.",
  },
  {
    lens: "Lens 3",
    title: "Stakeholder Compounding",
    question: "Does this build long-term trust, goodwill, and value for our clients, employees, and community?",
    detail: "Transactions end; relationships endure. Every commercial interaction must leave the client in a stronger financial or operational position than before.",
  },
];

export default function LeadershipPage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Governance Doctrine & Maxims"
        titlePrefix="Leadership"
        titleHighlight="Philosophy"
        titleSuffix="&amp; Operating Doctrine"
        description="The foundational principles, mental models, and ethical guidelines that govern capital allocation, management culture, and decision-making at RSD Enterprises."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Leadership Philosophy" },
        ]}
        icon={Award}
        stats={[
          { label: "Core Pillars", value: "6", sub: "Foundational Tenets" },
          { label: "Decision Framework", value: "3-Lens", sub: "Risk & Longevity Filter" },
          { label: "Primary Tenet", value: "Longevity", sub: "Institutions Over Companies" },
          { label: "Execution Code", value: "Relentless", sub: "Disciplined Daily Cadence" },
        ]}
      />

      {/* Executive Overview Section */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest">
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>The Leader&apos;s Perspective</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-light leading-tight">
                Leadership is Defined by <span className="text-gold-gradient">Responsibility</span>, Not Privilege
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-luxury-muted leading-relaxed">
                <p>
                  To lead is to serve. In founding Shreya Loans &amp; Finance and Lambodar LightCrafters India, my objective has never been to seek personal limelight, but to construct a dependable institutional engine that empowers entrepreneurs, generates employment, and elevates the commercial ecosystem of Maharashtra and India.
                </p>
                <p>
                  We operate with a philosophy centered on <strong>financial discipline</strong>, <strong>high execution velocity</strong>, and <strong>moral rectitude</strong>. The six pillars detailed below represent our non-negotiable operating doctrine.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle transition-all duration-300"
                >
                  <span>Read Full Biography</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl("Hello Rahul Sharad Dhakne, I would like to invite you for a leadership discussion / speaking engagement.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-900 hover:bg-luxury-800 border border-gold-500/30 hover:border-gold-400 transition-all duration-300"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Speaking / Advisory Inquiry</span>
                </a>
              </div>
            </Reveal>

            {/* Right: Key Quote Block */}
            <Reveal className="lg:col-span-5">
              <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/80 border border-gold-500/30 space-y-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <Quote className="w-10 h-10 text-gold-400/40" />

                <blockquote className="font-serif italic text-lg sm:text-xl text-gold-200 leading-relaxed">
                  &ldquo;{PORTFOLIO_DATA.personal.motto}&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-luxury-800 space-y-1">
                  <p className="font-serif font-bold text-luxury-light text-base">
                    Rahul Sharad Dhakne
                  </p>
                  <p className="text-xs text-gold-400 font-mono">
                    Founder • Shreya Loans &amp; Finance | Lambodar LightCrafters
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* The 6 Core Leadership Pillars Expanded */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Doctrine in Detail
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The 6 Pillars of <span className="text-gold-gradient">Executive Governance</span>
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              Every decision, investment, and operational mandate is filtered through these six foundational convictions.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERSHIP_PILLARS_EXPANDED.map((p, idx) => (
              <Reveal key={p.number} delay={idx * 0.08}>
                <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/80 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-6 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center font-mono font-bold text-gold-300 text-base">
                        {p.number}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-luxury-950 border border-gold-500/30 text-xs font-mono font-semibold text-gold-400">
                        {p.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                      {p.title}
                    </h3>

                    <p className="font-serif italic text-xs text-gold-300">
                      &ldquo;{p.essence}&rdquo;
                    </p>

                    <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                      {p.elaboration}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-luxury-800/80">
                    <div className="p-3.5 rounded-xl bg-luxury-950/70 border border-gold-500/20">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-semibold block">
                        Operating Rule:
                      </span>
                      <p className="text-xs text-champagne-light mt-0.5 italic">
                        {p.executiveRule}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-luxury-muted font-semibold block">
                        Applied Practices:
                      </span>
                      <ul className="space-y-1 text-xs text-luxury-muted">
                        {p.keyPractices.map((prac) => (
                          <li key={prac} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                            <span>{prac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* The 3-Lens Decision-Making Framework */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Decision Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The <span className="text-gold-gradient">3-Lens Decision</span> Framework
            </h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              How Rahul evaluates every prospective investment, loan structuring file, or industrial manufacturing contract.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {THREE_LENS_FRAMEWORK.map((item, idx) => (
              <Reveal key={item.lens} delay={idx * 0.1}>
                <div className="p-8 rounded-3xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-5 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-xs font-mono font-bold text-gold-400 inline-block">
                      {item.lens}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-luxury-light">
                      {item.title}
                    </h3>
                    <p className="font-serif italic text-xs text-gold-300 leading-relaxed">
                      &ldquo;{item.question}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-luxury-800 text-[11px] font-mono text-gold-400">
                    Status: Mandatory Gate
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
