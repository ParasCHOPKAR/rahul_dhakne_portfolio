"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Sparkles,
  Building2,
  ArrowRight,
  Calculator,
  Zap,
  FileCheck,
  Send,
  Home,
  UserCheck,
  Car,
  WalletCards,
  Coffee,
  GraduationCap,
  Briefcase,
  LampCeiling,
  Sun,
  Square,
  Factory,
  Trees,
  SlidersHorizontal,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import SectionHeader from "@/components/SectionHeader";
import {
  LUXURY_EASE,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";

interface VenturesSectionProps {
  onSelectInquiry: (type: string, message: string) => void;
}

export default function VenturesSection({ onSelectInquiry }: VenturesSectionProps) {
  const [activeTab, setActiveTab] = useState<"finance" | "lighting">("finance");

  // Finance Calculator States
  const [loanAmount, setLoanAmount] = useState<number>(2500000); // 25 Lakhs default
  const [loanTenureYears, setLoanTenureYears] = useState<number>(5);
  const [interestRate, setInterestRate] = useState<number>(10.5);

  // Lighting Estimator States
  const [selectedLightType, setSelectedLightType] = useState<string>("LED Street Lights");
  const [lightingScale, setLightingScale] = useState<string>("Municipal / Highway (500+ Units)");
  const [projectLocation, setProjectLocation] = useState<string>("Maharashtra");

  // Calculate EMI: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const calculateEMI = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = loanTenureYears * 12;

    if (monthlyRate === 0) {
      const emi = Math.round(principal / totalMonths);
      return {
        monthlyEMI: emi,
        totalInterest: 0,
        totalPayment: principal,
      };
    }

    const emi =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - principal;

    return {
      monthlyEMI: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    };
  };

  const emiResults = calculateEMI();
  const principalRatio =
    emiResults.totalPayment > 0
      ? Math.round((loanAmount / emiResults.totalPayment) * 100)
      : 100;

  // Helper to format currency in Indian numbering format
  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleApplyFinance = (serviceTitle?: string) => {
    const title = serviceTitle || "Financing Assistance";
    const msg = `Inquiry regarding ${title}. Estimated requirement: ${formatINR(
      loanAmount
    )} for ${loanTenureYears} years tenure.`;
    onSelectInquiry("Financial Services & Loan Advisory", msg);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInquireLighting = (productTitle?: string) => {
    const title = productTitle || selectedLightType;
    const msg = `Inquiry for Lambodar LightCrafters regarding ${title}. Scope: ${lightingScale}. Region: ${projectLocation}.`;
    onSelectInquiry("LED Lighting & Infrastructure Project", msg);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Icon mapping helper for services
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "UserCheck":
        return UserCheck;
      case "TrendingUp":
        return TrendingUp;
      case "Home":
        return Home;
      case "Building2":
        return Building2;
      case "Car":
        return Car;
      case "WalletCards":
        return WalletCards;
      case "Coffee":
        return Coffee;
      case "GraduationCap":
        return GraduationCap;
      case "Briefcase":
        return Briefcase;
      default:
        return TrendingUp;
    }
  };

  // Icon mapping helper for products
  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case "LampCeiling":
        return LampCeiling;
      case "Sun":
        return Sun;
      case "Square":
        return Square;
      case "Factory":
        return Factory;
      case "Trees":
        return Trees;
      case "SlidersHorizontal":
        return SlidersHorizontal;
      case "Cpu":
        return Cpu;
      case "ShieldCheck":
        return ShieldCheck;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="ventures" className="relative py-24 sm:py-28 bg-luxury-900/60 overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="02"
          eyebrow="Core Entrepreneurial Portfolio"
          icon={Building2}
          titlePrefix="Flagship"
          titleHighlight="Business Ventures"
          description="Founded and directed by Rahul Sharad Dhakne — uniting institutional financial engineering with precision industrial LED manufacturing."
        />

        {/* Flagship Switcher Tabs */}
        <Reveal className="flex justify-center mb-12">
          <div className="p-1.5 rounded-2xl bg-luxury-950/90 border border-gold-500/25 backdrop-blur-xl flex flex-col sm:flex-row gap-2 max-w-2xl w-full shadow-2xl">
            
            {/* Shreya Loans Tab Button */}
            <button
              type="button"
              onClick={() => setActiveTab("finance")}
              className={`relative flex-1 flex items-center justify-center space-x-3 py-3.5 px-6 rounded-xl text-sm font-semibold transition-colors duration-200 ${
                activeTab === "finance"
                  ? "text-luxury-950"
                  : "text-luxury-muted hover:text-luxury-light hover:bg-champagne/10"
              }`}
            >
              {activeTab === "finance" && (
                <motion.div
                  layoutId="ventureTabIndicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 shadow-gold-subtle"
                />
              )}
              <TrendingUp className="relative z-10 w-4 h-4 shrink-0" />
              <div className="relative z-10 text-left">
                <span className="block text-[10px] uppercase tracking-wider font-mono opacity-80">
                  Venture 01
                </span>
                <span className="block font-serif text-sm">Shreya Loans &amp; Finance</span>
              </div>
            </button>

            {/* Lambodar LightCrafters Tab Button */}
            <button
              type="button"
              onClick={() => setActiveTab("lighting")}
              className={`relative flex-1 flex items-center justify-center space-x-3 py-3.5 px-6 rounded-xl text-sm font-semibold transition-colors duration-200 ${
                activeTab === "lighting"
                  ? "text-luxury-950"
                  : "text-luxury-muted hover:text-luxury-light hover:bg-champagne/10"
              }`}
            >
              {activeTab === "lighting" && (
                <motion.div
                  layoutId="ventureTabIndicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 shadow-gold-subtle"
                />
              )}
              <Sparkles className="relative z-10 w-4 h-4 shrink-0" />
              <div className="relative z-10 text-left">
                <span className="block text-[10px] uppercase tracking-wider font-mono opacity-80">
                  Venture 02
                </span>
                <span className="block font-serif text-sm">Lambodar LightCrafters</span>
              </div>
            </button>

          </div>
        </Reveal>

        {/* Dynamic Venture Showcase */}
        <AnimatePresence mode="wait">
          {activeTab === "finance" ? (
            /* =========================================================================
               VENTURE 01: SHREYA LOANS & FINANCE
               ========================================================================= */
            <motion.div
              key="finance-section"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="space-y-12"
            >
              {/* Executive Overview Banner */}
              <Reveal className="glass-panel p-6 sm:p-10 rounded-3xl border-gold-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className="px-3 py-1 rounded bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-mono font-bold">
                        01 | FLAGSHIP VENTURE
                      </span>
                      <span className="text-xs uppercase tracking-wider text-luxury-muted font-medium">
                        Role: Founder
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
                      Shreya Loans & Finance
                    </h3>
                    
                    <p className="text-gold-300 font-serif italic text-base sm:text-lg">
                      &ldquo;{PORTFOLIO_DATA.shreyaFinance.tagline}&rdquo;
                    </p>

                    <p className="text-luxury-muted text-sm sm:text-base leading-relaxed">
                      {PORTFOLIO_DATA.shreyaFinance.summary}
                    </p>

                    <div className="pt-2">
                      <div className="p-4 rounded-xl bg-luxury-950/80 border border-gold-500/20">
                        <span className="text-[11px] uppercase tracking-wider text-gold-400 font-bold block mb-1">
                          Business Vision
                        </span>
                        <p className="text-sm font-medium text-luxury-light italic">
                          &ldquo;{PORTFOLIO_DATA.shreyaFinance.vision}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-center space-y-4 bg-luxury-950/70 p-6 rounded-2xl border border-gold-500/15 text-center">
                    <div className="text-gold-400 text-xs uppercase font-mono tracking-wider font-semibold">
                      Financing Architecture
                    </div>
                    <div className="font-serif text-3xl font-bold text-luxury-light">
                      9 Core Verticals
                    </div>
                    <p className="text-xs text-luxury-muted leading-relaxed">
                      From retail home & car loans to large-scale MSME credit, hotel funding, and educational institution capital.
                    </p>
                    <button
                      onClick={() => handleApplyFinance()}
                      className="w-full py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-luxury-950 font-semibold text-xs tracking-wider uppercase transition-colors shadow-gold-subtle"
                    >
                      Request Financing Assessment
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* 9 Services Grid */}
              <div>
                <Reveal className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                      Financial Solutions &amp; Credit Facilities
                    </h4>
                    <p className="text-xs text-luxury-muted mt-1">
                      Comprehensive financing spectrum tailored for individuals, entrepreneurs, and institutions
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-xs font-mono text-gold-400">
                    9 Services Available
                  </span>
                </Reveal>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {PORTFOLIO_DATA.shreyaFinance.services.map((service, sIdx) => {
                    const IconComp = getServiceIcon(service.iconName);
                    return (
                      <StaggerItem
                        key={service.id}
                        className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-all duration-300">
                              <IconComp className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-luxury-900 border border-luxury-700 text-luxury-muted">
                              0{sIdx + 1}
                            </span>
                          </div>

                          <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500">
                            {service.category}
                          </span>
                          <h5 className="font-serif text-lg font-bold text-luxury-light mt-1 mb-2 group-hover:text-gold-300 transition-colors">
                            {service.title}
                          </h5>
                          <p className="text-xs text-luxury-muted leading-relaxed mb-4">
                            {service.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-luxury-800/80 space-y-3">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-luxury-muted">Audience:</span>
                            <span className="text-luxury-light font-medium truncate max-w-[150px]">
                              {service.targetAudience}
                            </span>
                          </div>
                          <button
                            onClick={() => handleApplyFinance(service.title)}
                            className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-300 text-xs font-medium transition-colors"
                          >
                            <span>Inquire for {service.title}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </div>

              {/* Interactive Tool: Loan & Working Capital EMI Calculator */}
              <Reveal className="glass-panel p-6 sm:p-10 rounded-3xl border-gold-500/30 relative overflow-hidden">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                      Interactive Financing & EMI Estimator
                    </h4>
                    <p className="text-xs text-luxury-muted">
                      Simulate capital allocation, tenure structure, and monthly outflow projections
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Controls (7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Loan Amount Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-light">
                          Financing Requirement Amount
                        </label>
                        <span className="font-serif text-base sm:text-lg font-bold text-gold-300">
                          {formatINR(loanAmount)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={100000}
                        max={50000000}
                        step={100000}
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full accent-gold-400 h-2 bg-luxury-800 rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-luxury-muted mt-1 font-mono">
                        <span>₹1 Lakh</span>
                        <span>₹1 Crore</span>
                        <span>₹5 Crore</span>
                      </div>
                    </div>

                    {/* Tenure Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-light">
                          Loan Tenure (Years)
                        </label>
                        <span className="font-serif text-base sm:text-lg font-bold text-gold-300">
                          {loanTenureYears} {loanTenureYears === 1 ? "Year" : "Years"} ({loanTenureYears * 12} Months)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={20}
                        step={1}
                        value={loanTenureYears}
                        onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                        className="w-full accent-gold-400 h-2 bg-luxury-800 rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-luxury-muted mt-1 font-mono">
                        <span>1 Year</span>
                        <span>10 Years</span>
                        <span>20 Years</span>
                      </div>
                    </div>

                    {/* Interest Rate Slider */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-light">
                          Indicative Interest Rate (% p.a.)
                        </label>
                        <span className="font-serif text-base sm:text-lg font-bold text-gold-300">
                          {interestRate.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={8.0}
                        max={18.0}
                        step={0.25}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full accent-gold-400 h-2 bg-luxury-800 rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-luxury-muted mt-1 font-mono">
                        <span>8.0%</span>
                        <span>12.5%</span>
                        <span>18.0%</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Calculation Display (5 cols) */}
                  <div className="lg:col-span-5 bg-luxury-950 p-6 rounded-2xl border border-gold-500/25 flex flex-col justify-between space-y-6">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">
                        Projected Monthly Installment (EMI)
                      </p>
                      <p className="font-serif text-3xl sm:text-4xl font-bold text-gold-200 mt-1 tabular-nums">
                        {formatINR(emiResults.monthlyEMI)}
                        <span className="text-xs font-sans text-luxury-muted font-normal ml-1">
                          / month
                        </span>
                      </p>
                    </div>

                    {/* Principal vs Interest Allocation Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono text-luxury-muted">
                        <span>Principal ({principalRatio}%)</span>
                        <span>Interest ({100 - principalRatio}%)</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-luxury-800 overflow-hidden flex">
                        <div
                          className="h-full bg-gold-400 transition-all duration-300"
                          style={{ width: `${principalRatio}%` }}
                        />
                        <div
                          className="h-full bg-gold-600/45 transition-all duration-300"
                          style={{ width: `${100 - principalRatio}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-luxury-800 text-xs">
                      <div className="flex justify-between">
                        <span className="text-luxury-muted">Principal Amount:</span>
                        <span className="text-luxury-light font-semibold font-mono tabular-nums">
                          {formatINR(loanAmount)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-luxury-muted">Total Interest Amount:</span>
                        <span className="text-gold-400 font-semibold font-mono tabular-nums">
                          {formatINR(emiResults.totalInterest)}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-luxury-850 font-medium">
                        <span className="text-luxury-light">Total Capital Payable:</span>
                        <span className="text-gold-200 font-bold font-mono tabular-nums">
                          {formatINR(emiResults.totalPayment)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleApplyFinance()}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-luxury-950 font-bold text-xs uppercase tracking-wider transition-all shadow-gold-subtle flex items-center justify-center space-x-2"
                    >
                      <FileCheck className="w-4 h-4" />
                      <span>Proceed With This Loan Assessment</span>
                    </button>
                  </div>

                </div>
              </Reveal>
            </motion.div>
          ) : (
            /* =========================================================================
               VENTURE 02: LAMBODAR LIGHTCRAFTERS INDIA
               ========================================================================= */
            <motion.div
              key="lighting-section"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="space-y-12"
            >
              {/* Executive Overview Banner */}
              <Reveal className="glass-panel p-6 sm:p-10 rounded-3xl border-gold-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className="px-3 py-1 rounded bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-mono font-bold">
                        02 | FLAGSHIP VENTURE
                      </span>
                      <span className="text-xs uppercase tracking-wider text-luxury-muted font-medium">
                        Role: Founder
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
                      Lambodar LightCrafters India
                    </h3>
                    
                    <p className="text-gold-300 font-serif italic text-base sm:text-lg">
                      &ldquo;{PORTFOLIO_DATA.lambodarLighting.tagline}&rdquo;
                    </p>

                    <p className="text-luxury-muted text-sm sm:text-base leading-relaxed">
                      {PORTFOLIO_DATA.lambodarLighting.summary}
                    </p>

                    <div className="pt-2">
                      <div className="p-4 rounded-xl bg-luxury-950/80 border border-gold-500/20">
                        <span className="text-[11px] uppercase tracking-wider text-gold-400 font-bold block mb-1">
                          Business Vision
                        </span>
                        <p className="text-sm font-medium text-luxury-light italic">
                          &ldquo;{PORTFOLIO_DATA.lambodarLighting.vision}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-center space-y-4 bg-luxury-950/70 p-6 rounded-2xl border border-gold-500/15 text-center">
                    <div className="text-gold-400 text-xs uppercase font-mono tracking-wider font-semibold">
                      Manufacturing Excellence
                    </div>
                    <div className="font-serif text-3xl font-bold text-luxury-light">
                      8 Product Lines
                    </div>
                    <p className="text-xs text-luxury-muted leading-relaxed">
                      Street lights, high bay fixtures, floodlights, panels & turnkey government/institutional tender execution.
                    </p>
                    <button
                      onClick={() => handleInquireLighting()}
                      className="w-full py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-luxury-950 font-semibold text-xs tracking-wider uppercase transition-colors shadow-gold-subtle"
                    >
                      Request Project Quotation
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* 8 Products Portfolio Grid */}
              <div>
                <Reveal className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                      LED Lighting Product Portfolio
                    </h4>
                    <p className="text-xs text-luxury-muted mt-1">
                      Engineered for high luminous efficacy, IP66 thermal resilience, and long operating lifecycle
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-xs font-mono text-gold-400">
                    8 Industrial Lines
                  </span>
                </Reveal>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {PORTFOLIO_DATA.lambodarLighting.products.map((product, pIdx) => {
                    const ProductIcon = getProductIcon(product.iconName);
                    return (
                      <StaggerItem
                        key={product.id}
                        className="glass-panel glass-panel-hover p-5 rounded-2xl flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-luxury-950 transition-all duration-300">
                              <ProductIcon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-luxury-900 border border-luxury-700 text-luxury-muted">
                              0{pIdx + 1}
                            </span>
                          </div>

                          <span className="text-[9px] font-semibold uppercase tracking-wider text-gold-500">
                            {product.category}
                          </span>
                          <h5 className="font-serif text-base font-bold text-luxury-light mt-1 mb-2 group-hover:text-gold-300 transition-colors">
                            {product.title}
                          </h5>
                          <p className="text-xs text-luxury-muted leading-relaxed mb-3">
                            {product.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-luxury-800/80 space-y-2">
                          <div className="bg-luxury-950/80 p-2 rounded-lg border border-gold-500/10 text-[10px] text-gold-300/90 font-mono">
                            {product.specs}
                          </div>
                          <p className="text-[10px] text-luxury-muted truncate">
                            <strong className="text-luxury-light">Use:</strong> {product.applications}
                          </p>
                          <button
                            onClick={() => handleInquireLighting(product.title)}
                            className="w-full flex items-center justify-center space-x-1.5 py-1.5 px-3 rounded-lg bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-300 text-xs font-medium transition-colors"
                          >
                            <span>Inquire Specs</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerGrid>
              </div>

              {/* Project & Tender Specification Tool */}
              <Reveal className="glass-panel p-6 sm:p-10 rounded-3xl border-gold-500/30 relative overflow-hidden">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-luxury-light">
                      Infrastructure & Tender Lighting Project Estimator
                    </h4>
                    <p className="text-xs text-luxury-muted">
                      Tailor custom photometric specifications for municipal bodies, contractors, and industrial plants
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  
                  {/* Select Luminaire Type */}
                  <div className="bg-luxury-950 p-5 rounded-2xl border border-gold-500/15 space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                      1. Select Luminaire Category
                    </label>
                    <select
                      value={selectedLightType}
                      onChange={(e) => setSelectedLightType(e.target.value)}
                      className="w-full bg-luxury-900 border border-gold-500/30 rounded-xl px-3.5 py-2.5 text-xs text-luxury-light focus:outline-none focus:border-gold-400"
                    >
                      <option value="LED Street Lights">LED Street Lights (Highway / Municipal)</option>
                      <option value="LED Flood Lights">LED Flood Lights (High-Mast / Stadium)</option>
                      <option value="LED High Bay Lights">LED High Bay Lights (Heavy Industrial)</option>
                      <option value="LED Panel Lights">LED Panel Lights (Corporate / Healthcare)</option>
                      <option value="LED Garden & Landscape Lights">LED Garden & Landscape Lights</option>
                      <option value="Industrial & Commercial Lighting Solutions">Custom Industrial Turnkey Solution</option>
                      <option value="Government and Institutional Lighting Projects">Government / PWD / Smart City Tender</option>
                    </select>
                    <p className="text-[11px] text-luxury-muted pt-1">
                      BIS certified, surge protected up to 10kV, high LM-80 certified LED chips.
                    </p>
                  </div>

                  {/* Select Project Scale & Location */}
                  <div className="bg-luxury-950 p-5 rounded-2xl border border-gold-500/15 space-y-3">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gold-400 block mb-1">
                        2. Project Volume / Scope
                      </label>
                      <select
                        value={lightingScale}
                        onChange={(e) => setLightingScale(e.target.value)}
                        className="w-full bg-luxury-900 border border-gold-500/30 rounded-xl px-3.5 py-2 text-xs text-luxury-light focus:outline-none focus:border-gold-400"
                      >
                        <option value="Small Commercial (50 - 200 Fixtures)">Small Commercial (50 - 200 Fixtures)</option>
                        <option value="Medium Industrial Plant (200 - 500 Fixtures)">Medium Industrial Plant (200 - 500 Fixtures)</option>
                        <option value="Municipal / Highway (500+ Units)">Municipal / Highway (500+ Units)</option>
                        <option value="State Smart City Tender (1000+ Units)">State Smart City Tender (1000+ Units)</option>
                        <option value="Turnkey Institutional Campus Audit">Turnkey Institutional Campus Audit</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-gold-400 block mb-1">
                        Target Region / State
                      </label>
                      <select
                        value={projectLocation}
                        onChange={(e) => setProjectLocation(e.target.value)}
                        className="w-full bg-luxury-900 border border-gold-500/30 rounded-xl px-3.5 py-2 text-xs text-luxury-light focus:outline-none focus:border-gold-400"
                      >
                        <option value="Maharashtra (Chhatrapati Sambhajinagar / Pune / Mumbai / Nashik / Nagpur)">Maharashtra (Core Base)</option>
                        <option value="Gujarat & Western India">Gujarat & Western India</option>
                        <option value="Karnataka & Southern India">Karnataka & Southern India</option>
                        <option value="North India & NCR">North India & NCR</option>
                        <option value="Pan-India Municipal Project">Pan-India Municipal Project</option>
                      </select>
                    </div>
                  </div>

                  {/* Submission Action */}
                  <div className="bg-luxury-950 p-5 rounded-2xl border border-gold-500/15 space-y-3 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-400 block mb-1">
                        3. Fast-Track RFQ / Tender Bid
                      </span>
                      <p className="text-xs text-luxury-muted leading-relaxed">
                        Direct engagement with Lambodar LightCrafters manufacturing division.
                      </p>
                    </div>

                    <button
                      onClick={() => handleInquireLighting()}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-luxury-950 font-bold text-xs uppercase tracking-wider transition-all shadow-gold-subtle flex items-center justify-center space-x-2"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Technical Proposal</span>
                    </button>
                  </div>

                </div>
              </Reveal>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
