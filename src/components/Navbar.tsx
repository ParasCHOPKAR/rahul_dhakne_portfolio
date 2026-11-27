"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  FileText,
  ArrowUpRight,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { useTheme } from "@/components/ThemeProvider";

interface NavbarProps {
  onOpenProfile: () => void;
}

export default function Navbar({ onOpenProfile }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      if (isHomePage) {
        const sections = [
          "home",
          "about",
          "ventures",
          "interests",
          "vision-mission",
          "leadership",
          "contact",
        ];

        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveSection("contact");
          return;
        }

        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 180 && rect.bottom >= 180) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Rahul", href: "/about" },
    { name: "Ventures", href: "/ventures", hasDropdown: true },
    { name: "Strategic Focus", href: "/strategic-focus" },
    { name: "Vision & Mission", href: "/vision-mission" },
    { name: "Leadership", href: "/leadership" },
    { name: "Contact", href: "/contact" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return isHomePage && (activeSection === "home" || !activeSection);
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    if (isHomePage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0d0907]/95 backdrop-blur-md border-b border-[#3b271e]/70 py-2.5 shadow-2xl"
            : "bg-[#0d0907]/60 backdrop-blur-sm py-3.5 border-b border-[#3b271e]/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Monogram Brand Crest matching Mockup */}
            <Link
              href="/"
              onClick={handleHomeClick}
              className="group flex items-center space-x-3 cursor-pointer"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#1a120e] border border-[#ea580c]/50 shadow-[0_0_15px_rgba(234,88,12,0.2)] group-hover:scale-105 transition-all duration-300">
                <span className="font-serif font-bold text-white text-base tracking-wider">
                  RSD
                </span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-xs sm:text-sm font-bold tracking-wider text-white">
                  RAHUL SHARAD
                </span>
                <span className="font-serif text-xs sm:text-sm font-bold tracking-wider text-white">
                  DHAKNE
                </span>
                <span className="text-[9px] tracking-widest text-[#ea580c] uppercase font-semibold mt-0.5">
                  ENTREPRENEUR &amp; FOUNDER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links matching Mockup */}
            <nav className="hidden lg:flex items-center space-x-1 bg-[#140e0b]/80 border border-[#3b271e]/70 px-2 py-1.5 rounded-full backdrop-blur-md">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={link.href === "/" ? handleHomeClick : undefined}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 flex items-center space-x-1 ${
                      active
                        ? "text-white bg-[#2b1b14] shadow-sm font-semibold border border-[#ea580c]/30"
                        : "text-[#b0a59c] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="w-3 h-3 text-[#b0a59c] ml-0.5" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA Buttons matching Mockup */}
            <div className="hidden sm:flex items-center space-x-3">
              {/* Theme Pill Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-medium text-[#d1cbc5] bg-[#1a120e]/80 hover:bg-[#251a14] border border-[#3e2c24] hover:border-[#ea580c]/40 rounded-full transition-all duration-200"
                title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
                aria-label={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
              >
                {theme === "dark" ? (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#ea580c]" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#ea580c]" />
                    <span>Light</span>
                  </>
                )}
              </button>

              {/* Connect Orange Gradient Button */}
              <Link
                href="/contact"
                className="flex items-center space-x-1.5 px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#ea580c] bg-[length:200%_auto] hover:bg-right rounded-xl shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 text-[#ea580c] hover:bg-white/5 rounded-lg border border-[#3e2c24]"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <button
                onClick={onOpenProfile}
                className="p-2 text-[#ea580c] hover:bg-white/5 rounded-lg border border-[#3e2c24]"
                title="Executive Brief"
              >
                <FileText className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:text-[#ea580c] rounded-lg focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-[#ea580c]" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#0d0907]/98 border-b border-[#3e2c24] backdrop-blur-xl px-6 py-6 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (link.href === "/" && isHomePage) {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors border-l-2 ${
                      active
                        ? "text-[#ea580c] bg-[#231711] border-[#ea580c]"
                        : "text-[#d1cbc5] hover:text-white hover:bg-white/5 border-transparent hover:border-[#ea580c]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-[#34241c] flex flex-col space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center space-x-2 w-full py-2.5 text-sm font-medium text-white bg-[#1a120e] border border-[#3e2c24] rounded-lg"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-4 h-4 text-[#ea580c]" />
                      <span>Switch to Light Theme</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#ea580c]" />
                      <span>Switch to Dark Theme</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenProfile();
                  }}
                  className="flex items-center justify-center space-x-2 w-full py-2.5 text-sm font-medium text-[#ea580c] bg-[#1a120e] border border-[#3e2c24] rounded-lg"
                >
                  <FileText className="w-4 h-4 text-[#ea580c]" />
                  <span>View Executive Profile</span>
                </button>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center space-x-2 w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#ea580c] to-[#c2410c] rounded-lg shadow-lg"
                >
                  <span>Initiate Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
