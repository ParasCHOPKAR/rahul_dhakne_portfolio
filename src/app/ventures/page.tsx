"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Sparkles,
  Building2,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  PhoneCall,
  Clock,
  Layers,
  Award,
  Zap,
  Sliders,
  FileSpreadsheet,
  Cpu,
  Factory,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl, ServiceItem, ProductItem } from "@/data/portfolioData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function VenturesPage() {
  const [activeTab, setActiveTab] = useState<"finance" | "lighting">("finance");
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Business Loans");

  const financeData = PORTFOLIO_DATA.shreyaFinance;
  const lightingData = PORTFOLIO_DATA.lambodarLighting;

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Enterprise Showcase & Specifications"
        titlePrefix="Flagship"
        titleHighlight="Ventures & Capabilities"
        titleSuffix="— Built for Generational Value"
        description="Comprehensive deep-dive into Shreya Loans & Finance and Lambodar LightCrafters India — uniting disciplined financial engineering with state-of-the-art domestic LED manufacturing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flagship Ventures" },
        ]}
        icon={Layers}
        stats={[
          { label: "Financial Verticals", value: "9+", sub: "Retail, MSME & Institutional" },
          { label: "Industrial LED Lines", value: "8+", sub: "Govt & Municipal Grade" },
          { label: "In-House Quality", value: "100%", sub: "BIS & Tender Compliant" },
          { label: "Turnaround Time", value: "Fast-Track", sub: "Dedicated Advisory Desks" },
        ]}
      />

      {/* Venture Selector Tabs */}
      <div className="sticky top-20 z-30 bg-luxury-950/95 backdrop-blur-md border-b border-gold-500/20 py-4 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-luxury-900 border border-gold-500/30">
            <button
              type="button"
              onClick={() => setActiveTab("finance")}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === "finance"
                  ? "bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 text-luxury-950 shadow-gold-subtle"
                  : "text-luxury-muted hover:text-luxury-light hover:bg-luxury-800"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>01. Shreya Loans &amp; Finance</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("lighting")}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === "lighting"
                  ? "bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 text-luxury-950 shadow-gold-subtle"
                  : "text-luxury-muted hover:text-luxury-light hover:bg-luxury-800"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>02. Lambodar LightCrafters India</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: SHREYA LOANS & FINANCE */}
      {activeTab === "finance" && (
        <section className="py-16 sm:py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Enterprise Header Card */}
            <Reveal>
              <div className="p-8 sm:p-12 rounded-3xl bg-luxury-900/80 border border-gold-500/30 relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-mono uppercase tracking-widest">
                    <span>Venture 01 • Financial Services</span>
                  </div>
                  <span className="font-mono text-xs text-luxury-muted">
                    Founder: Rahul Sharad Dhakne • Headquartered in Maharashtra
                  </span>
                </div>

                <div className="space-y-3 max-w-4xl">
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-light">
                    Shreya Loans &amp; Finance
                  </h2>
                  <p className="font-serif italic text-lg sm:text-xl text-gold-300">
                    &ldquo;{financeData.tagline}&rdquo;
                  </p>
                  <p className="text-sm sm:text-base text-luxury-muted leading-relaxed">
                    {financeData.summary} We act as strategic debt advisors and credit facilitators, structuring reliable debt financing across retail mortgages, MSME working capital, commercial vehicle fleets, and multi-crore institutional project funding.
                  </p>
                </div>

                {/* Quick Action Matrix */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl("Hello Rahul Sharad Dhakne, I would like to consult regarding Shreya Loans & Finance advisory.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle transition-all duration-300"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Instant WhatsApp Loan Inquiry</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-800 hover:bg-luxury-700 border border-gold-500/30 transition-all duration-300"
                  >
                    <span>Submit Formal Corporate Dossier</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Complete Breakdown of 9 Financing Verticals */}
            <div className="space-y-8">
              <Reveal className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                  Service Portfolio
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light">
                  9 Comprehensive <span className="text-gold-gradient">Financing Verticals</span>
                </h3>
                <p className="text-sm text-luxury-muted">
                  Structured to meet the liquidity needs of salaried individuals, growing MSMEs, and high-capital institutions.
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {financeData.services.map((svc: ServiceItem) => (
                  <StaggerItem key={svc.id}>
                    <div className="p-6 rounded-2xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-4 h-full flex flex-col justify-between group">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20">
                            {svc.category}
                          </span>
                          <span className="text-xs font-mono text-luxury-muted">
                            Verified
                          </span>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-luxury-light group-hover:text-gold-300 transition-colors">
                          {svc.title}
                        </h4>

                        <p className="text-xs text-luxury-muted leading-relaxed">
                          {svc.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-luxury-800/80 space-y-3">
                        <div className="text-[11px] font-mono text-gold-300 flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{svc.highlight}</span>
                        </div>

                        <div className="text-[11px] text-luxury-muted">
                          <span className="font-semibold text-luxury-light">Target: </span>
                          {svc.targetAudience}
                        </div>

                        <a
                          href={buildWhatsAppUrl(`Hello Rahul Sharad Dhakne, I am interested in inquiring about ${svc.title} at Shreya Loans & Finance.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-luxury-800 hover:bg-gold-500/20 text-xs font-semibold text-gold-300 border border-gold-500/25 transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>Apply for {svc.title}</span>
                        </a>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Eligibility & Documentation Checklist */}
            <Reveal className="p-8 sm:p-10 rounded-3xl bg-luxury-900/50 border border-luxury-800 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                  Transparency &amp; Readiness
                </span>
                <h3 className="font-serif text-2xl font-bold text-luxury-light">
                  Standard Documentation Checklist
                </h3>
                <p className="text-xs sm:text-sm text-luxury-muted">
                  Keep these key records ready for expedited underwriting and minimal turnaround time.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-5 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-3">
                  <h4 className="font-serif text-base font-bold text-champagne-light">
                    1. Salaried Individuals
                  </h4>
                  <ul className="text-xs text-luxury-muted space-y-2 list-disc list-inside">
                    <li>PAN Card &amp; Aadhaar Card (KYC)</li>
                    <li>Latest 3 Months Salary Slips</li>
                    <li>Latest 6 Months Bank Salary Account Statement</li>
                    <li>Form 16 / Proof of Employment Continuity</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-3">
                  <h4 className="font-serif text-base font-bold text-champagne-light">
                    2. MSMEs &amp; Self-Employed
                  </h4>
                  <ul className="text-xs text-luxury-muted space-y-2 list-disc list-inside">
                    <li>Business Registration Certificate &amp; Udyam Aadhaar</li>
                    <li>Latest 2 to 3 Years ITR with Computation of Income</li>
                    <li>12 Months Primary Current Account Bank Statements</li>
                    <li>GST Filing Returns &amp; Audited P&amp;L Statements</li>
                  </ul>
                </div>

                <div className="p-5 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-3">
                  <h4 className="font-serif text-base font-bold text-champagne-light">
                    3. Institutional &amp; Project Loans
                  </h4>
                  <ul className="text-xs text-luxury-muted space-y-2 list-disc list-inside">
                    <li>Company Incorporation / Trust Registration Deed</li>
                    <li>Detailed Project Feasibility &amp; CMA Report</li>
                    <li>Property Title Search &amp; Approved Sanction Plans</li>
                    <li>Audited Balance Sheets for Past 3 Financial Years</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* 5-Step Advisory Flow */}
            <div className="space-y-8">
              <Reveal className="text-center max-w-3xl mx-auto space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                  How We Work
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light">
                  The Shreya Loans <span className="text-gold-gradient">5-Step Advisory Flow</span>
                </h3>
                <p className="text-xs sm:text-sm text-luxury-muted">
                  From initial financial evaluation to post-disbursal capital deployment.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { step: "01", title: "Assessment", desc: "Confidential review of your funding quantum and balance sheet capabilities." },
                  { step: "02", title: "Structuring", desc: "Crafting the optimum loan tenure, rate structure, and collateral terms." },
                  { step: "03", title: "Underwriting", desc: "Coordinating with national banking partners & NBFCs for priority vetting." },
                  { step: "04", title: "Sanction", desc: "Issuing formal sanction letters with zero hidden clauses or surprises." },
                  { step: "05", title: "Disbursement", desc: "Seamless liquidity transfer and long-term capital advisory support." },
                ].map((s) => (
                  <div key={s.step} className="p-5 rounded-2xl bg-luxury-900/60 border border-luxury-800 space-y-2 text-center sm:text-left">
                    <span className="font-mono font-bold text-lg text-gold-400 block">{s.step}</span>
                    <h4 className="font-serif text-base font-bold text-luxury-light">{s.title}</h4>
                    <p className="text-xs text-luxury-muted leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: LAMBODAR LIGHTCRAFTERS INDIA */}
      {activeTab === "lighting" && (
        <section className="py-16 sm:py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Enterprise Header Card */}
            <Reveal>
              <div className="p-8 sm:p-12 rounded-3xl bg-luxury-900/80 border border-gold-500/30 relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-mono uppercase tracking-widest">
                    <span>Venture 02 • High-Tech LED Manufacturing</span>
                  </div>
                  <span className="font-mono text-xs text-luxury-muted">
                    Founder: Rahul Sharad Dhakne • Industrial Fabrication Hub, Chhatrapati Sambhajinagar
                  </span>
                </div>

                <div className="space-y-3 max-w-4xl">
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-luxury-light">
                    Lambodar LightCrafters India
                  </h2>
                  <p className="font-serif italic text-lg sm:text-xl text-gold-300">
                    &ldquo;{lightingData.tagline}&rdquo;
                  </p>
                  <p className="text-sm sm:text-base text-luxury-muted leading-relaxed">
                    {lightingData.summary} Engineered specifically for Indian environmental conditions — handling extreme voltage spikes, high monsoon humidity, and continuous industrial operations with certified photometric efficiency.
                  </p>
                </div>

                {/* Quick Action Matrix */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl("Hello Rahul Sharad Dhakne, I would like to request a quotation/catalog for Lambodar LightCrafters LED luminaires.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle transition-all duration-300"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Request LED Catalog &amp; Pricing</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-800 hover:bg-luxury-700 border border-gold-500/30 transition-all duration-300"
                  >
                    <span>Municipal / PWD Tender Collaboration</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Manufacturing Quality & Engineering Standards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: "ADC12 Die-Cast Housing", desc: "Corrosion-resistant pure aluminum casting ensuring rapid thermal dissipation and 50,000+ hour lifespans." },
                { title: "10kV - 20kV Surge Guard", desc: "Built-in multi-stage surge protection shielding internal drivers from harsh Indian grid fluctuations." },
                { title: "IP66 & IP67 Ingress Rating", desc: "Completely sealed against dust storms, torrential rains, and harsh outdoor industrial environments." },
                { title: "High Luminous Efficacy", desc: "Delivers 140+ to 160 lm/W utilizing world-class Lumileds, Osram, and Bridgelux LED emitters." },
              ].map((m) => (
                <div key={m.title} className="p-6 rounded-2xl bg-luxury-900/60 border border-luxury-800 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-luxury-light">{m.title}</h4>
                  <p className="text-xs text-luxury-muted leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>

            {/* Complete Product Catalog */}
            <div className="space-y-8">
              <Reveal className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                  Industrial Product Lines
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light">
                  Certified Commercial &amp; <span className="text-gold-gradient">Municipal Luminaires</span>
                </h3>
                <p className="text-sm text-luxury-muted">
                  Fully compliant with BIS standards, municipal tender specifications, and smart city photometric guidelines.
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lightingData.products.map((p: ProductItem) => (
                  <StaggerItem key={p.id}>
                    <div className="p-6 rounded-2xl bg-luxury-900/60 border border-luxury-800 hover:border-gold-500/40 transition-all duration-300 space-y-4 h-full flex flex-col justify-between group">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20">
                            {p.category}
                          </span>
                          <span className="text-xs font-mono text-luxury-muted">
                            Heavy-Duty
                          </span>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-luxury-light group-hover:text-gold-300 transition-colors">
                          {p.title}
                        </h4>

                        <p className="text-xs text-luxury-muted leading-relaxed">
                          {p.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-luxury-800/80 space-y-3">
                        <div className="p-2.5 rounded-lg bg-luxury-950/70 border border-luxury-800/80">
                          <span className="text-[10px] uppercase font-mono text-gold-400 block font-semibold">
                            Technical Specs:
                          </span>
                          <p className="text-xs font-mono text-luxury-light mt-0.5">
                            {p.specs}
                          </p>
                        </div>

                        <div className="text-[11px] text-luxury-muted">
                          <span className="font-semibold text-luxury-light">Applications: </span>
                          {p.applications}
                        </div>

                        <a
                          href={buildWhatsAppUrl(`Hello Rahul Sharad Dhakne, I would like to request technical specifications and tender pricing for ${p.title} at Lambodar LightCrafters India.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-luxury-800 hover:bg-gold-500/20 text-xs font-semibold text-gold-300 border border-gold-500/25 transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                          <span>Request Quotation for {p.title}</span>
                        </a>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Municipal & Tender Capabilities */}
            <Reveal className="p-8 sm:p-10 rounded-3xl bg-luxury-900/50 border border-luxury-800 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                  Public Infrastructure &amp; Smart Cities
                </span>
                <h3 className="font-serif text-2xl font-bold text-luxury-light">
                  Government &amp; Institutional Supply Capabilities
                </h3>
                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed max-w-3xl">
                  Lambodar LightCrafters India actively partners with Municipal Corporations, Public Works Departments (PWD), State Road Development Authorities, and Industrial Development Corporations (MIDC). We provide full turnkey support including Dialux photometric simulation reports, tender bid documentation, and high-volume production batches.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                <div className="p-4 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-1">
                  <span className="text-xl font-serif font-bold text-gold-300">BIS &amp; NABL</span>
                  <p className="text-xs text-luxury-muted">Full compliance with Indian Standards (IS 10322 &amp; IS 16102).</p>
                </div>
                <div className="p-4 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-1">
                  <span className="text-xl font-serif font-bold text-gold-300">Dialux Simulations</span>
                  <p className="text-xs text-luxury-muted">Complimentary photometric lux audit for roads and industrial shopfloors.</p>
                </div>
                <div className="p-4 rounded-xl bg-luxury-950/70 border border-luxury-800 space-y-1">
                  <span className="text-xl font-serif font-bold text-gold-300">Prompt Spares &amp; AMC</span>
                  <p className="text-xs text-luxury-muted">Reliable warranty backed by local manufacturing and technical support.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Venture Synergy Section */}
      <section className="py-20 bg-luxury-900/40 border-t border-gold-500/20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <Reveal className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Strategic Convergence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              The Dual-Engine Advantage: <span className="text-gold-gradient">Finance + Industry</span>
            </h2>
            <p className="text-sm sm:text-base text-luxury-muted leading-relaxed max-w-3xl mx-auto">
              Our unique strength lies in combining analytical balance-sheet discipline with industrial manufacturing capability. Shreya Loans unlocks capital for enterprises; Lambodar LightCrafters provides the physical infrastructure to illuminate India.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/strategic-focus"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle transition-all duration-300"
            >
              <span>Explore Strategic Focus</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-900 hover:bg-luxury-850 border border-gold-500/30 hover:border-gold-400 transition-all duration-300"
            >
              <span>Connect with Founder</span>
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
