"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface FooterProps {
  onOpenProfile: () => void;
}

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Rahul", href: "/about" },
  { label: "Flagship Ventures", href: "/ventures" },
  { label: "Strategic Focus", href: "/strategic-focus" },
  { label: "Vision & Mission", href: "/vision-mission" },
  { label: "Leadership Philosophy", href: "/leadership" },
  { label: "Executive Contact", href: "/contact" },
];

export default function Footer({ onOpenProfile }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer relative border-t border-gold-500/20 pt-20 pb-10 overflow-hidden">
      {/* Subtle architectural top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-56 bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Executive Pre-Footer Callout Banner */}
        <Reveal>
          <div className="glass-panel rounded-3xl p-6 sm:p-10 mb-16 border-gold-500/25 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-[11px] font-mono uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-tilak" />
                  <span>Executive Desk • Chhatrapati Sambhajinagar</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light tracking-tight">
                  Building <span className="text-gold-gradient">Sustainable Institutions</span> Across India
                </h2>
                <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed">
                  Connect directly for structured corporate &amp; MSME financing, municipal LED lighting tenders, or long-term strategic partnerships.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-300 hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-champagne hover:bg-champagne-light border border-champagne-light/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>Executive Brief</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Main 4-Column Architectural Grid */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-luxury-800/80">
          {/* Column 1: Executive Identity (4 cols) */}
          <StaggerItem className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-espresso border border-gold-400/40 text-champagne-light font-serif font-bold text-lg shadow-gold-subtle group-hover:scale-105 transition-transform">
                {PORTFOLIO_DATA.personal.monogram}
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-tilak ring-2 ring-luxury-950" />
              </div>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold tracking-wide text-luxury-light group-hover:text-gold-300 transition-colors">
                  RAHUL SHARAD DHAKNE
                </h3>
                <p className="text-[10px] tracking-widest text-gold-400 uppercase font-semibold">
                  Entrepreneur • Founder • Institution Builder
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-luxury-muted leading-relaxed max-w-sm">
              Uniting financial governance with industrial LED manufacturing to create dependable institutions, employment, and generational value.
            </p>

            <blockquote className="border-l-2 border-gold-400/70 pl-3.5 py-0.5">
              <p className="font-serif italic text-xs text-gold-300 leading-relaxed">
                &ldquo;{PORTFOLIO_DATA.personal.motto}&rdquo;
              </p>
            </blockquote>
          </StaggerItem>

          {/* Column 2: Explore Links (2 cols) */}
          <StaggerItem className="lg:col-span-2 space-y-4">
            <p className="text-[11px] uppercase tracking-widest font-mono font-bold text-gold-400">
              Explore
            </p>
            <ul className="space-y-2.5 text-xs text-luxury-muted">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center space-x-1.5 hover:text-gold-300 transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/40 group-hover:bg-gold-400 group-hover:w-2 transition-all duration-200" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Column 3: Flagship Ventures (3 cols) */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-widest font-mono font-bold text-gold-400">
              Flagship Ventures
            </p>
            <div className="space-y-3">
              <Link
                href="/ventures"
                className="group block p-3.5 rounded-xl bg-luxury-900/70 hover:bg-luxury-850 border border-luxury-800 hover:border-gold-500/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
                    <span className="text-xs font-semibold text-luxury-light group-hover:text-gold-300 transition-colors">
                      Shreya Loans &amp; Finance
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-luxury-muted group-hover:text-gold-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-luxury-muted leading-snug">
                  Retail, MSME &amp; Institutional Credit Advisory
                </p>
              </Link>

              <Link
                href="/ventures"
                className="group block p-3.5 rounded-xl bg-luxury-900/70 hover:bg-luxury-850 border border-luxury-800 hover:border-gold-500/40 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span className="text-xs font-semibold text-luxury-light group-hover:text-gold-300 transition-colors">
                      Lambodar LightCrafters India
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-luxury-muted group-hover:text-gold-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-luxury-muted leading-snug">
                  LED Manufacturing &amp; Smart City Lighting
                </p>
              </Link>
            </div>
          </StaggerItem>

          {/* Column 4: Direct Office Contact (3 cols) */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-widest font-mono font-bold text-gold-400">
              Executive Office
            </p>
            <div className="space-y-3 text-xs text-luxury-muted">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {PORTFOLIO_DATA.contact.locationName}
                </span>
              </div>

              <a
                href={`mailto:${PORTFOLIO_DATA.contact.emailPlaceholder}`}
                className="flex items-center space-x-2.5 hover:text-gold-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono">{PORTFOLIO_DATA.contact.emailPlaceholder}</span>
              </a>

              <a
                href={`tel:${PORTFOLIO_DATA.contact.phoneTel}`}
                className="flex items-center space-x-2.5 hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono text-luxury-light font-medium">
                  {PORTFOLIO_DATA.contact.phoneDisplay}
                </span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2.5 hover:text-gold-300 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Direct WhatsApp Consultation</span>
              </a>

              <div className="flex items-start space-x-2.5 pt-1 text-[11px] text-luxury-muted/85">
                <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>{PORTFOLIO_DATA.contact.officeHours}</span>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>

        {/* Refined Bottom Bar */}
        <div className="pt-7 lg:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-luxury-muted">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} <span className="text-luxury-light font-medium">Rahul Sharad Dhakne</span>. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-luxury-muted/80">
              MGM University • BBA – Finance
            </span>
            <span className="hidden sm:inline text-luxury-700">|</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1.5 text-gold-400 hover:text-gold-300 font-medium transition-colors"
            >
              <span>Return to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
