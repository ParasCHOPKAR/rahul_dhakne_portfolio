"use client";

import { useState, useEffect } from "react";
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
} from "lucide-react";
import confetti from "canvas-confetti";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import SectionHeader from "@/components/SectionHeader";
import { Reveal } from "@/components/MotionPrimitives";
import { PORTFOLIO_DATA, buildWhatsAppUrl } from "@/data/portfolioData";

interface ContactSectionProps {
  initialInquiryType?: string;
  initialMessage?: string;
}

export default function ContactSection({
  initialInquiryType,
  initialMessage,
}: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: initialInquiryType || PORTFOLIO_DATA.contact.inquiryTypes[0],
    message: initialMessage || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  // Sync if parent updates initial props
  useEffect(() => {
    if (initialInquiryType) {
      setFormData((prev) => ({ ...prev, inquiryType: initialInquiryType }));
    }
  }, [initialInquiryType]);

  useEffect(() => {
    if (initialMessage) {
      setFormData((prev) => ({ ...prev, message: initialMessage }));
    }
  }, [initialMessage]);

  const buildInquiryWhatsAppUrl = () => {
    const lines = [
      "Hello Rahul Sharad Dhakne,",
      "New Executive Inquiry from Portfolio Website:",
      "",
      `Nature of Engagement: ${formData.inquiryType}`,
      `Full Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone}`,
      ...(formData.organization
        ? [`Organization: ${formData.organization}`]
        : []),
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

    // Open WhatsApp synchronously in user gesture to avoid popup blocking
    try {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      // Safe fallback; direct WhatsApp button remains visible on confirmation screen
    }

    // Complete submission confirmation state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebratory confetti matching active theme
      try {
        const isLight = document.documentElement.classList.contains("light");
        confetti({
          particleCount: 70,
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
    <section id="contact" className="relative py-24 sm:py-28 bg-luxury-900/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeader
          sectionNumber="06"
          eyebrow="Professional Enquiries & Partnerships"
          icon={MessageSquare}
          titlePrefix="Connect With"
          titleHighlight="Rahul Sharad Dhakne"
          description={PORTFOLIO_DATA.contact.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info & Institutional Presence (5 cols) */}
          <Reveal className="lg:col-span-5 space-y-6">
            {/* Executive Contact Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border-gold-500/30 space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-400 block font-mono">
                  EXECUTIVE OFFICE
                </span>
                <h3 className="font-serif text-2xl font-bold text-luxury-light mt-1">
                  Direct Business Engagement
                </h3>
                <p className="text-xs text-luxury-muted mt-2 leading-relaxed">
                  Open for strategic alliances, institutional credit structuring, municipal LED contracts, and entrepreneurial ventures.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-luxury-800">
                {/* Location */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-luxury-muted uppercase font-semibold">
                      Headquarters & Location
                    </span>
                    <p className="text-sm font-medium text-luxury-light mt-0.5">
                      Chhatrapati Sambhajinagar, Maharashtra, India
                    </p>
                    <span className="text-[11px] text-gold-400 font-mono">
                      Serving Clients Pan-India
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
                      Executive Inquiries
                    </span>
                    <p className="text-sm font-medium text-luxury-light mt-0.5 font-mono">
                      {PORTFOLIO_DATA.contact.emailPlaceholder}
                    </p>
                    <span className="text-[11px] text-luxury-muted">
                      Direct forwarding to executive desk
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
                      Available for Calls &amp; WhatsApp Consultation
                    </span>
                  </div>
                </div>

                {/* Working Hours / SLA */}
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-luxury-muted uppercase font-semibold">
                      Operating Hours & SLA
                    </span>
                    <p className="text-sm font-medium text-luxury-light mt-0.5">
                      {PORTFOLIO_DATA.contact.officeHours}
                    </p>
                    <span className="text-[11px] text-gold-400 font-mono">
                      Guaranteed review within 24 business hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-luxury-800">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2.5 py-3 px-4 rounded-xl bg-luxury-950 hover:bg-luxury-900 border border-gold-500/30 hover:border-[#25D366]/60 text-gold-300 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp: {PORTFOLIO_DATA.contact.phoneDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Credo Stamp */}
            <div className="p-5 rounded-2xl bg-luxury-950/80 border border-gold-500/15 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-serif font-bold text-luxury-light">
                  Professional Integrity & Confidentiality
                </p>
                <p className="text-[11px] text-luxury-muted">
                  All corporate financing and manufacturing tender inquiries are governed by strict confidentiality.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Enquiries Form (7 cols) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border-gold-500/30 relative">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gold-500/15 border-2 border-gold-400 flex items-center justify-center text-gold-400 shadow-gold-subtle">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-luxury-light">
                    Inquiry Successfully Received
                  </h3>
                  <p className="text-sm text-luxury-muted max-w-md">
                    Thank you for reaching out, <strong>{formData.name}</strong>. Your enquiry regarding <em>{formData.inquiryType}</em> has been transmitted to Rahul Sharad Dhakne&apos;s executive office.
                  </p>
                  <div className="p-4 rounded-xl bg-luxury-950 border border-gold-500/20 text-xs text-gold-300 font-mono">
                    Reference ID: {referenceId}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                    <a
                      href={lastWhatsappUrl || buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors shadow-lg"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Send on WhatsApp ({PORTFOLIO_DATA.contact.phoneDisplay})</span>
                    </a>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          organization: "",
                          inquiryType: PORTFOLIO_DATA.contact.inquiryTypes[0],
                          message: "",
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-luxury-950 bg-gold-400 hover:bg-gold-300 transition-colors"
                    >
                      Submit Another Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-luxury-light">
                        Initiate Professional Dialogue
                      </h3>
                      <p className="text-xs text-luxury-muted mt-1">
                        Please specify your requirement to connect directly with Rahul&apos;s executive desk.
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-luxury-950/90 border border-[#25D366]/40 hover:border-[#25D366] text-champagne-light text-xs font-mono shrink-0 transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>{PORTFOLIO_DATA.contact.phoneDisplay}</span>
                    </a>
                  </div>

                  {/* Inquiry Type Radio / Dropdown */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-gold-400 block mb-2">
                      Nature of Engagement
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) =>
                        setFormData({ ...formData, inquiryType: e.target.value })
                      }
                      className="w-full bg-luxury-950 border border-gold-500/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-luxury-light focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                    >
                      {PORTFOLIO_DATA.contact.inquiryTypes.map((type, idx) => (
                        <option key={idx} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-luxury-muted block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Anand Kulkarni"
                        className="w-full bg-luxury-950 border border-gold-500/25 rounded-xl px-4 py-3 text-xs sm:text-sm text-luxury-light placeholder:text-luxury-600 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-luxury-muted block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. anand@company.in"
                        className="w-full bg-luxury-950 border border-gold-500/25 rounded-xl px-4 py-3 text-xs sm:text-sm text-luxury-light placeholder:text-luxury-600 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone and Organization Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-luxury-muted block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-luxury-950 border border-gold-500/25 rounded-xl px-4 py-3 text-xs sm:text-sm text-luxury-light placeholder:text-luxury-600 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-luxury-muted block mb-1">
                        Organization / Enterprise Name
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({ ...formData, organization: e.target.value })
                        }
                        placeholder="e.g. Apex Infra Ltd"
                        className="w-full bg-luxury-950 border border-gold-500/25 rounded-xl px-4 py-3 text-xs sm:text-sm text-luxury-light placeholder:text-luxury-600 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message / Requirement Details */}
                  <div>
                    <label className="text-xs font-medium text-luxury-muted block mb-1">
                      Project or Financing Summary *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Outline your proposal, loan requirement amount, or tender/lighting specification..."
                      className="w-full bg-luxury-950 border border-gold-500/25 rounded-xl p-4 text-xs sm:text-sm text-luxury-light placeholder:text-luxury-600 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-luxury-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:from-gold-200 hover:to-gold-500 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <span className="w-4 h-4 border-2 border-luxury-950 border-t-transparent rounded-full animate-spin" />
                        <span>Connecting to WhatsApp Desk...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit &amp; Send via WhatsApp ({PORTFOLIO_DATA.contact.phoneDisplay})</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-luxury-muted">
                    Enquiries are sent directly to Rahul Sharad Dhakne&apos;s WhatsApp desk ({PORTFOLIO_DATA.contact.phoneDisplay}) under strict confidentiality.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
