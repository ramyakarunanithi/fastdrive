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

    const handleScroll = () => {
      if (window.scrollY > 750 && !hasDismissed && !submitted) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasDismissed, submitted]);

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
        origin: { y: 0.8 },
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
    }, 3500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.94 }}
          transition={{ type: 'spring', damping: 24, stiffness: 260 }}
          className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-40 w-[calc(100vw-24px)] max-w-[350px] bg-[#080D0B] border-2 border-[#00A872]/60 rounded-3xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#00A872]" />

          <button
            onClick={handleDismiss}
            aria-label="Close callback popup"
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#0C1411] border border-[#24342D] text-gray-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {!submitted ? (
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#00A872] bg-[#0C1411] border border-[#24342D] px-2.5 py-1 rounded-full mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Quick Slot Booking</span>
              </div>

              <h4 className="font-display font-black italic text-lg text-white leading-snug pr-6">
                Book Your 1-on-1 Session
              </h4>

              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <input
                  type="text"
                  placeholder="Full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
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
                  className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Pickup area"
                    value={formData.pickupArea}
                    onChange={(e) => setFormData({ ...formData, pickupArea: e.target.value })}
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                  <select
                    value={formData.carType}
                    onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="group w-full py-2.5 px-4 rounded-full bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer min-h-[40px]"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-black" />
                  <RollText text="Book your slot" />
                  <RollArrow className="w-3.5 h-3.5 text-black" />
                </button>

                <div className="text-center pt-0.5">
                  <a
                    href="tel:+918778459305"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-[#00A872] transition-colors"
                  >
                    <Phone className="w-3 h-3 text-[#00A872]" />
                    <span>Or call +91 87784 59305</span>
                  </a>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-4 text-center space-y-2">
              <CheckCircle2 className="w-9 h-9 text-[#00A872] mx-auto" />
              <h5 className="font-display font-bold italic text-sm text-white">
                Opening WhatsApp!
              </h5>
              <p className="text-xs text-gray-400">
                Booking details sent to +91 87784 59305.
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
