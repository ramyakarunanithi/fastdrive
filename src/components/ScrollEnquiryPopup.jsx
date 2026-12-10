import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Sparkles, Phone, CheckCircle2 } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_NUMBER = '918778459305';

export default function ScrollEnquiryPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    pickupArea: '',
    carType: 'Manual',
  });

  useEffect(() => {
    const dismissed = sessionStorage.getItem('fd_scroll_popup_dismissed');
    if (dismissed) {
      setHasDismissed(true);
      return;
    }

    let idleTimer = null;

    // Wait until the user scrolls past 1100px AND pauses scrolling for 900ms
    // so iPhone touch momentum scrolling is NEVER interrupted mid-swipe!
    const handleScroll = () => {
      if (hasDismissed || submitted || isVisible) return;
      if (idleTimer) clearTimeout(idleTimer);

      if (window.scrollY > 1100) {
        idleTimer = setTimeout(() => {
          if (!sessionStorage.getItem('fd_scroll_popup_dismissed')) {
            setIsVisible(true);
          }
        }, 900);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasDismissed, submitted, isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    setHasDismissed(true);
    sessionStorage.setItem('fd_scroll_popup_dismissed', 'true');
  };

  const buildWhatsAppUrl = () => {
    const message =
      `Hi Fastdriveee, I want to book my driving slot!\n\n` +
      `Name: ${formData.fullName || 'Learner'}\n` +
      `Mobile: ${formData.mobile}\n` +
      `Pickup Area: ${formData.pickupArea || 'Chennai'}\n` +
      `Car Type: ${formData.carType}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.mobile.trim()) return;
    const waUrl = buildWhatsAppUrl();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#00A872', '#10B981', '#34D399', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsVisible(false);
      setHasDismissed(true);
      sessionStorage.setItem('fd_scroll_popup_dismissed', 'true');
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="relative w-full max-w-[380px] bg-[#080D0B] border-2 border-[#00A872]/60 rounded-3xl p-6 shadow-[0_24px_80px_rgba(0,168,114,0.22)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#00A872]" />

            <button
              onClick={handleDismiss}
              aria-label="Close popup"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#0C1411] border border-[#24342D] text-gray-400 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#00A872] bg-[#0C1411] border border-[#24342D] px-2.5 py-1 rounded-full mb-2.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Quick Slot Booking</span>
                </div>

                <h4 className="font-display font-black italic text-xl text-white leading-snug pr-6">
                  Book Your 1-on-1 Session
                </h4>

                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    placeholder="Full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-2.5 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                  />

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    placeholder="Mobile number *"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })
                    }
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-2.5 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                  />

                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Pickup area"
                      value={formData.pickupArea}
                      onChange={(e) => setFormData({ ...formData, pickupArea: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2.5 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                    />
                    <select
                      value={formData.carType}
                      onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3 py-2.5 text-[16px] sm:text-sm text-white focus:outline-none"
                    >
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="group w-full py-3.5 px-5 rounded-full bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer min-h-[46px]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-black" />
                    <RollText text="Book your slot" />
                    <RollArrow className="w-3.5 h-3.5 text-black" />
                  </button>

                  <div className="text-center pt-1">
                    <a
                      href="tel:+918778459305"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-300 hover:text-[#00A872] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#00A872]" />
                      <span>Or call +91 87784 59305</span>
                    </a>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-5 text-center space-y-2.5">
                <CheckCircle2 className="w-10 h-10 text-[#00A872] mx-auto" />
                <h5 className="font-display font-bold italic text-base text-white">
                  Opening WhatsApp!
                </h5>
                <p className="text-xs text-gray-400">
                  Booking details sent to +91 87784 59305.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
