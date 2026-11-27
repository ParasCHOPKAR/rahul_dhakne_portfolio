"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Layers,
  Factory,
  Landmark,
  MapPin,
  Handshake,
  FileText,
  Play,
  GraduationCap,
  X,
  Check,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { LUXURY_EASE } from "@/components/MotionPrimitives";

interface HeroProps {
  onOpenProfile: () => void;
}

const FEATURE_DOCK_ITEMS = [
  {
    title: "Business Development",
    subtitle: "Identify, build and scale high-potential ventures",
    icon: TrendingUp,
  },
  {
    title: "Financial Solutions",
    subtitle: "Structured funding & strategic capital support",
    icon: Layers,
  },
  {
    title: "LED Manufacturing",
    subtitle: "Industrial-grade lighting solutions and systems",
    icon: Factory,
  },
  {
    title: "Infra & Institutional Growth",
    subtitle: "Building long-term, value-driven institutions",
    icon: Landmark,
  },
];

export default function Hero({ onOpenProfile }: HeroProps) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 sm:pb-12 overflow-hidden bg-[#0c0806]"
    >
      {/* 1. Full-Bleed Desk Photographic Background (Raw, Sharp & Crystal Clear) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/image.png"
          alt="Rahul Sharad Dhakne — Entrepreneur, Founder & Business Leader"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-[78%_22%] lg:object-[68%_30%] select-none pointer-events-none"
        />

        {/* Gradient strictly restricted to the left half so the text is crisp, leaving the right side 100% clear with ZERO blur or overlay */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[62%] lg:w-[50%] bg-gradient-to-r from-[#0c0806] via-[#0c0806]/95 to-transparent pointer-events-none" />
      </div>

      {/* 3. Floating Official Profile Card on the Desk (matching mockup) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: LUXURY_EASE }}
        className="hidden md:block absolute right-[20%] lg:right-[24%] xl:right-[26%] bottom-[23%] lg:bottom-[21%] z-20"
      >
        <div className="p-4 sm:p-5 rounded-2xl bg-[#160f0c]/90 backdrop-blur-xl border border-[#3e2c24] shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-2 max-w-[270px]">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#ea580c] font-semibold block">
            OFFICIAL PROFILE
          </span>
          <div className="flex items-center space-x-2">
            <h3 className="font-serif font-bold text-base text-white">
              Rahul Sharad Dhakne
            </h3>
            <span className="w-4 h-4 rounded-full bg-[#ea580c] text-white flex items-center justify-center text-[10px] shadow-sm">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
          </div>
          <p className="text-xs text-[#a89d95]">
            Founder &amp; Institution Builder
          </p>
          <div className="pt-2.5 border-t border-[#34241c] flex items-center space-x-2 text-xs text-[#d1cbc5]">
            <GraduationCap className="w-4 h-4 text-[#ea580c] shrink-0" />
            <span>MGM University • BBA – Finance</span>
          </div>
        </div>
      </motion.div>

      {/* 4. Watch Intro Circular Button (matching mockup) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: LUXURY_EASE }}
        className="hidden md:flex items-center space-x-3.5 absolute right-[4%] lg:right-[7%] xl:right-[8%] bottom-[24%] lg:bottom-[22%] z-20"
      >
        <button
          type="button"
          onClick={() => setIsVideoModalOpen(true)}
          className="w-12 h-12 rounded-full bg-white text-[#ea580c] flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:scale-110 hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] transition-all duration-300 group"
          title="Watch Executive Intro"
          aria-label="Watch Executive Intro"
        >
          <Play className="w-5 h-5 fill-current ml-0.5 group-hover:scale-105 transition-transform" />
        </button>
        <div className="text-left">
          <span className="text-sm font-bold text-white block">
            Watch Intro
          </span>
          <span className="text-xs text-[#a89d95] block">
            (1:24 min)
          </span>
        </div>
      </motion.div>

      {/* 5. Main Hero Content (Left Column) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl space-y-5">
          {/* Eyebrow Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#1c130f]/80 border border-[#3e2b22] text-[#d6d0cb] text-xs font-mono uppercase tracking-widest shadow-md backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-pulse" />
            <span>ENTREPRENEUR • FOUNDER • BUSINESS LEADER</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="font-serif font-extrabold tracking-tight text-4xl sm:text-6xl lg:text-7xl leading-[1.06] text-white"
          >
            RAHUL SHARAD <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#fb923c]">
              DHAKNE
            </span>
          </motion.h1>

          {/* Quote Block with Orange Vertical Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
            className="flex items-start space-x-3.5 pt-1"
          >
            <div className="w-1 self-stretch bg-[#ea580c] rounded-full shrink-0 min-h-[44px]" />
            <p className="font-serif italic text-lg sm:text-xl text-[#ece7e2] leading-snug">
              &ldquo;Building Businesses. Creating Opportunities. Shaping the Future.&rdquo;
            </p>
          </motion.div>

          {/* Executive Summary */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: LUXURY_EASE }}
            className="text-sm sm:text-base text-[#b8ada4] leading-relaxed max-w-xl"
          >
            I am Rahul Sharad Dhakne, an entrepreneur focused on building sustainable businesses, creating meaningful opportunities and establishing institutions that deliver long-term value.
          </motion.p>

          {/* CTA Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            {/* Primary Orange Gradient Button */}
            <Link
              href="/ventures"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#ea580c] bg-[length:200%_auto] hover:bg-right shadow-[0_0_25px_rgba(234,88,12,0.4)] hover:shadow-[0_0_35px_rgba(234,88,12,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Explore Flagship Ventures</span>
              <span>&rarr;</span>
            </Link>

            {/* Strategic Partnerships Button */}
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm text-white bg-[#1a120e]/80 hover:bg-[#251a14] border border-[#3e2c24] hover:border-[#ea580c]/50 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Handshake className="w-4 h-4 text-[#ea580c]" />
              <span>Strategic Partnerships</span>
            </Link>

            {/* Executive One-Pager Button */}
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm text-white bg-[#1a120e]/80 hover:bg-[#251a14] border border-[#3e2c24] hover:border-[#ea580c]/50 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4 text-[#ea580c]" />
              <span>Executive One-Pager</span>
            </button>
          </motion.div>

          {/* Quick Metrics Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: LUXURY_EASE }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#34241c]/80 w-full max-w-xl"
          >
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[#ea580c] block">
                2
              </span>
              <span className="text-xs text-[#a89d95] block mt-0.5">
                Flagship Ventures
              </span>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[#ea580c] block">
                9+
              </span>
              <span className="text-xs text-[#a89d95] block mt-0.5">
                Financing Verticals
              </span>
            </div>
            <div>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-[#ea580c] block">
                8+
              </span>
              <span className="text-xs text-[#a89d95] block mt-0.5">
                Industrial LED Lines
              </span>
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold text-[#ea580c] flex items-center space-x-1 mt-1">
                <MapPin className="w-4 h-4 shrink-0 text-[#ea580c]" />
                <span>Maharashtra</span>
              </span>
              <span className="text-xs text-[#a89d95] block mt-0.5">
                Core Location
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 6. Bottom Horizontal 4-Pillar Glass Dock (matching mockup) */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.42, ease: LUXURY_EASE }}
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 lg:mt-14"
      >
        <div className="p-4 sm:p-5 rounded-2xl bg-[#140e0b]/92 backdrop-blur-xl border border-[#3b271e]/75 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {FEATURE_DOCK_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start space-x-3.5 group">
                  <div className="w-11 h-11 rounded-xl bg-[#231711] border border-[#442c21] flex items-center justify-center text-[#ea580c] shrink-0 group-hover:scale-105 group-hover:border-[#ea580c]/50 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-white group-hover:text-[#ea580c] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#a89d95] leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* 7. Watch Intro Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#140e0b] border border-[#ea580c]/40 p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#1f140f] text-[#a89d95] hover:text-white border border-[#3e2c24]"
                aria-label="Close intro video"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#ea580c] font-semibold">
                  EXECUTIVE INTRODUCTION
                </span>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Rahul Sharad Dhakne — Vision &amp; Institutions
                </h3>
              </div>

              {/* Video Player Preview Frame */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-[#3e2c24] flex items-center justify-center group">
                <Image
                  src="/images/image.png"
                  alt="Video thumbnail"
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative z-10 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#ea580c] text-white flex items-center justify-center mx-auto shadow-2xl">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-white">
                    Executive Overview • Duration 1:24 min
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#34241c] text-xs text-[#a89d95]">
                <span>Chhatrapati Sambhajinagar, Maharashtra</span>
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(false)}
                  className="text-white hover:text-[#ea580c] font-semibold"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
