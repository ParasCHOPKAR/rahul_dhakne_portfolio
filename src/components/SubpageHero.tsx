"use client";

import Link from "next/link";
import { ArrowLeft, LucideIcon } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

interface SubpageHeroProps {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  icon?: LucideIcon;
  stats?: { label: string; value: string; sub?: string }[];
}

export default function SubpageHero({
  badge,
  titlePrefix,
  titleHighlight,
  titleSuffix = "",
  description,
  breadcrumbs,
  icon: Icon,
  stats,
}: SubpageHeroProps) {
  return (
    <div className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden border-b border-gold-500/20 bg-luxury-950">
      {/* Background radial gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-tilak/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Navigation Breadcrumb & Back Link */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs font-mono">
            <nav className="flex items-center space-x-2 text-luxury-muted">
              {breadcrumbs.map((crumb, idx) => (
                <div key={crumb.label} className="flex items-center space-x-2">
                  {idx > 0 && <span className="text-gold-500/40">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-gold-300 transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-gold-300 font-semibold">{crumb.label}</span>
                  )}
                </div>
              ))}
            </nav>

            <Link
              href="/"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-luxury-900/80 border border-gold-500/25 text-luxury-muted hover:text-gold-300 hover:border-gold-400 transition-all text-[11px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home Overview</span>
            </Link>
          </div>
        </Reveal>

        {/* Masthead Content */}
        <Reveal delay={0.1}>
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-mono uppercase tracking-widest">
              {Icon && <Icon className="w-3.5 h-3.5 text-gold-400" />}
              <span>{badge}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-luxury-light leading-[1.12]">
              {titlePrefix}{" "}
              <span className="text-gold-gradient">{titleHighlight}</span>{" "}
              {titleSuffix}
            </h1>

            <p className="text-base sm:text-lg text-luxury-muted leading-relaxed max-w-3xl">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Subpage Key Metrics Bar (if provided) */}
        {stats && stats.length > 0 && (
          <Reveal delay={0.2} className="mt-12 pt-8 border-t border-luxury-800/80">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {stats.map((s) => (
                <div key={s.label} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-champagne-light">
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold text-gold-400 uppercase tracking-wider font-mono">
                    {s.label}
                  </div>
                  {s.sub && (
                    <div className="text-[11px] text-luxury-muted">{s.sub}</div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
