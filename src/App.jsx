import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import AboutSection from './components/AboutSection';
import RoadStepsSection from './components/RoadStepsSection';
import SkillsSection from './components/SkillsSection';
import WhyUsSection from './components/WhyUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import ScrollEnquiryPopup from './components/ScrollEnquiryPopup';
import WhatsAppBot from './components/WhatsAppBot';

export default function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const openEnquiry = () => setIsEnquiryOpen(true);
  const closeEnquiry = () => setIsEnquiryOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white overflow-x-clip">
      <Navbar onOpenEnquiry={openEnquiry} />

      <main className="flex-1 pt-[66px]">
        <Hero onOpenEnquiry={openEnquiry} />
        <MarqueeStrip />
        <AboutSection onOpenEnquiry={openEnquiry} />
        <RoadStepsSection />
        <SkillsSection onOpenEnquiry={openEnquiry} />
        <WhyUsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Centered Scroll-Triggered Quick Slot Booking Popup (waits until scroll stops so iPhone never freezes mid-swipe) */}
      <ScrollEnquiryPopup />

      {/* Interactive WhatsApp Bot */}
      <WhatsAppBot />

      {/* Enquiry Modal */}
      <EnquiryModal isOpen={isEnquiryOpen} onClose={closeEnquiry} />
    </div>
  );
}
