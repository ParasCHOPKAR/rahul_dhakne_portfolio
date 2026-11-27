"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import VenturesSection from "@/components/VenturesSection";
import BusinessInterestsSection from "@/components/BusinessInterestsSection";
import VisionMissionSection from "@/components/VisionMissionSection";
import LeadershipSection from "@/components/LeadershipSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ExecutiveProfileModal from "@/components/ExecutiveProfileModal";
import FloatingActions from "@/components/FloatingActions";
import { ScrollProgressBar, SectionDivider } from "@/components/MotionPrimitives";

export default function Home() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<string>("Financial Services & Loan Advisory");
  const [inquiryMessage, setInquiryMessage] = useState<string>("");

  const handleSelectInquiry = (type: string, message: string) => {
    setInquiryType(type);
    setInquiryMessage(message);
  };

  return (
    <main className="relative min-h-screen bg-luxury-950 text-luxury-light overflow-x-clip">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Executive Floating Navigation */}
      <Navbar onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenProfile={() => setIsProfileModalOpen(true)} />

      <SectionDivider />

      {/* About Section */}
      <AboutSection />

      <SectionDivider />

      {/* Flagship Ventures (Shreya Loans & Lambodar LightCrafters) */}
      <VenturesSection onSelectInquiry={handleSelectInquiry} />

      <SectionDivider />

      {/* Strategic Business Focus */}
      <BusinessInterestsSection />

      <SectionDivider />

      {/* Vision & Mission */}
      <VisionMissionSection />

      <SectionDivider />

      {/* Leadership Philosophy (6 Pillars) */}
      <LeadershipSection />

      <SectionDivider />

      {/* Contact & Inquiries */}
      <ContactSection
        initialInquiryType={inquiryType}
        initialMessage={inquiryMessage}
      />

      <SectionDivider />

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileModalOpen(true)} />

      {/* Floating Action Buttons */}
      <FloatingActions />

      {/* Executive Profile Modal (Printable Sheet) */}
      <ExecutiveProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </main>
  );
}
