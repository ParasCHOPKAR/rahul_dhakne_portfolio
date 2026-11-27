"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Clock,
  Phone,
  Send,
  CheckCircle,
  ArrowUpRight,
  MessageSquare,
  ShieldCheck,
  Building2,
  FileText,
  HelpCircle,
  Briefcase,
  ChevronDown,
} from "lucide-react";
import confetti from "canvas-confetti";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import SubpageHero from "@/components/SubpageHero";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Reveal, StaggerGrid, StaggerItem, SectionDivider } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";

const CONTACT_FAQS = [
  {
    q: "What is the typical turnaround time for loan advisory inquiries?",
    a: "Initial credit assessments and preliminary eligibility checks through Shreya Loans & Finance are conducted within 24 to 48 business hours upon submission of complete KYC and financial records.",
  },
  {
    q: "How can municipalities or contractors request tender specifications for LED lighting?",
    a: "You can submit your technical schedule or RFQ directly through this contact portal or via WhatsApp (+91 93259 53398). Our technical team provides Dialux photometric simulation reports, BIS compliance sheets, and formal commercial proposals within 2 to 3 working days.",
  },
  {
    q: "Are corporate financing and project inquiries kept confidential?",
    a: "Yes. All balance sheets, project feasibility dossiers, and proprietary financial discussions are governed by strict confidentiality and non-disclosure standards.",
  },
  {
    q: "Can I schedule an in-person meeting with Rahul Sharad Dhakne?",
    a: "Yes. In-person executive consultations take place at our executive office in Chhatrapati Sambhajinagar, Maharashtra. Due to travel and operational schedules, meetings are strictly by prior appointment.",
  },
];

export default function ContactPage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: PORTFOLIO_DATA.contact.inquiryTypes[0],
    budget: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  const buildInquiryWhatsAppUrl = () => {
    const lines = [
      "Hello Rahul Sharad Dhakne,",
      "New Executive Inquiry from Official Website:",
      "",
      `Nature of Engagement: ${formData.inquiryType}`,
      `Full Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone}`,
      ...(formData.organization ? [`Organization: ${formData.organization}`] : []),
      ...(formData.budget ? [`Estimated Scale/Budget: ${formData.budget}`] : []),
      "",
      "Inquiry Details:",
      formData.message,
    ];
    return buildWhatsAppUrl(lines.join("\n"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const waUrl = buildInquiryWhatsAppUrl();
    const generatedRef = `RSD-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setLastWhatsappUrl(waUrl);
    setReferenceId(generatedRef);

    try {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      // Safe fallback
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      try {
        const isLight = document.documentElement.classList.contains("light");
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.8 },
          colors: isLight
            ? ["#cc3f1c", "#e45229", "#040404", "#ffffff"]
            : ["#fdd98d", "#e6ae52", "#eceae7", "#423028", "#c43b2b"],
        });
      } catch {
        // Safe fallback
      }
    }, 600);
  };

  return (
    <main className="min-h-screen bg-luxury-950 text-luxury-light">
      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Subpage Masthead */}
      <SubpageHero
        badge="Executive Desk & Engagement"
        titlePrefix="Executive Office &amp;"
        titleHighlight="Direct Inquiries"
        titleSuffix="— Connect Today"
        description="Official communication channels for structured debt advisory, municipal LED lighting tenders, strategic co-ventures, and executive partnerships."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact & Inquiries" },
        ]}
        icon={MessageSquare}
        stats={[
          { label: "Direct WhatsApp", value: "+91 93259 53398", sub: "Instant Consultation" },
          { label: "Headquarters", value: "Maharashtra", sub: "Chhatrapati Sambhajinagar" },
          { label: "Response Window", value: "< 24 Hours", sub: "Fast-Track Review" },
          { label: "Confidentiality", value: "Strict NDA", sub: "Fiduciary Standard" },
        ]}
      />

      {/* Core Office & Direct Channels Section */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Official Headquarters Card & Verified Channels (5 cols) */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/80 border border-gold-500/30 space-y-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-400 block font-mono">
                    OFFICIAL HEADQUARTERS
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-luxury-light mt-1">
                    Rahul Sharad Dhakne
                  </h3>
                  <p className="text-xs text-luxury-muted mt-2 leading-relaxed">
                    Founder of Shreya Loans &amp; Finance and Lambodar LightCrafters India. Direct correspondence for corporate, institutional, and government inquiries.
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-luxury-800">
                  {/* Location */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-luxury-muted uppercase font-semibold">
                        Registered Office
                      </span>
                      <p className="text-sm font-medium text-luxury-light mt-0.5">
                        Chhatrapati Sambhajinagar, Maharashtra, India
                      </p>
                      <span className="text-[11px] text-gold-400 font-mono">
                        Pan-India Project Execution
                      </span>
                    </div>
                  </div>

                  {/* Direct Phone & WhatsApp */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-luxury-muted uppercase font-semibold">
                        Direct Phone &amp; WhatsApp
                      </span>
                      <a
                        href={`tel:${PORTFOLIO_DATA.contact.phoneTel}`}
                        className="block text-sm font-semibold text-champagne-light hover:text-gold-300 mt-0.5 font-mono transition-colors"
                      >
                        {PORTFOLIO_DATA.contact.phoneDisplay}
                      </a>
                      <span className="text-[11px] text-gold-400 font-mono">
                        Available for Direct Call &amp; WhatsApp Desk
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-luxury-muted uppercase font-semibold">
                        Executive Desk Email
                      </span>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.contact.emailPlaceholder}`}
                        className="block text-sm font-medium text-luxury-light hover:text-gold-300 mt-0.5 font-mono transition-colors"
                      >
                        {PORTFOLIO_DATA.contact.emailPlaceholder}
                      </a>
                      <span className="text-[11px] text-luxury-muted">
                        Forwarded directly to founder&apos;s desk
                      </span>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-luxury-muted uppercase font-semibold">
                        Executive Working Hours
                      </span>
                      <p className="text-sm font-medium text-luxury-light mt-0.5">
                        {PORTFOLIO_DATA.contact.officeHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Quick Dispatch Button */}
                <div className="pt-4 border-t border-luxury-800">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg transition-all duration-300"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp Chat ({PORTFOLIO_DATA.contact.phoneDisplay})</span>
                  </a>
                </div>
              </div>

              {/* Confidentiality Commitment */}
              <div className="p-6 rounded-2xl bg-luxury-900/50 border border-luxury-800 flex items-start space-x-3.5">
                <ShieldCheck className="w-6 h-6 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-luxury-light">
                    Confidentiality &amp; Non-Disclosure
                  </h4>
                  <p className="text-xs text-luxury-muted leading-relaxed">
                    All financing structures, manufacturing designs, balance sheets, and project proposals are governed by strict commercial confidentiality.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Advanced Interactive Inquiry Form (7 cols) */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-luxury-900/80 border border-gold-500/30 relative overflow-hidden shadow-2xl">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-400 block font-mono">
                        DIRECT ENGAGEMENT
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light mt-1">
                        Submit an Executive Inquiry
                      </h3>
                      <p className="text-xs sm:text-sm text-luxury-muted mt-2">
                        Complete this brief dossier. Upon submission, it will instantly generate a tracking reference and open an official WhatsApp channel for direct dialogue.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Vikramaditya Patil"
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors"
                        />
                      </div>

                      {/* Organization */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="e.g. Apex Industrial Works"
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="v.patil@apexworks.com"
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Inquiry Type */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Nature of Inquiry *
                        </label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light outline-none transition-colors"
                        >
                          {PORTFOLIO_DATA.contact.inquiryTypes.map((type) => (
                            <option key={type} value={type} className="bg-luxury-950 text-luxury-light">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Scale / Budget */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                          Project Scale / Ticket Size
                        </label>
                        <input
                          type="text"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          placeholder="e.g. ₹25 Lakhs – ₹2 Crores"
                          className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message Details */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-luxury-muted font-mono">
                        Brief Project / Requirements Overview *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your financing requirement, lighting luminaire bill of quantities (BOQ), or strategic proposition..."
                        className="w-full px-4 py-3 rounded-xl bg-luxury-950/80 border border-luxury-800 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 text-sm text-luxury-light placeholder:text-luxury-muted/40 outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing &amp; Dispatching...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Dispatch Dossier &amp; Open WhatsApp Desk</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="py-10 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-gold-500/10 border-2 border-gold-400 text-gold-300 flex items-center justify-center mx-auto shadow-gold-subtle animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold">
                        TRANSMISSION CONFIRMED
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-light">
                        Inquiry Successfully Generated
                      </h3>
                      <p className="text-sm text-luxury-muted max-w-md mx-auto leading-relaxed">
                        Your executive dossier has been logged. You may also track this inquiry using your reference code below.
                      </p>
                    </div>

                    <div className="inline-block p-4 rounded-xl bg-luxury-950/80 border border-gold-500/30">
                      <span className="text-[11px] font-mono text-luxury-muted uppercase block">
                        Reference Number:
                      </span>
                      <span className="font-mono text-lg font-bold text-gold-300 tracking-wider">
                        {referenceId}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={lastWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Continue to WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            phone: "",
                            organization: "",
                            inquiryType: PORTFOLIO_DATA.contact.inquiryTypes[0],
                            budget: "",
                            message: "",
                          });
                        }}
                        className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-luxury-light bg-luxury-800 hover:bg-luxury-700 border border-luxury-700 transition-all"
                      >
                        <span>Submit Another Dossier</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Consultation & Office FAQs */}
      <section className="py-20 sm:py-24 bg-luxury-900/40 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="text-center space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-semibold block">
              Engagement Protocol
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-light">
              Executive Consultation <span className="text-gold-gradient">FAQs</span>
            </h2>
            <p className="text-sm text-luxury-muted">
              Common questions regarding meetings, proposal review times, and tender procedures.
            </p>
          </Reveal>

          <div className="space-y-4">
            {CONTACT_FAQS.map((faq, idx) => {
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
