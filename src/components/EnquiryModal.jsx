import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Phone, CheckCircle2 } from 'lucide-react';
import BrandLogo from './BrandLogo';
import RollText from './RollText';
import RollArrow from './RollArrow';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_NUMBER = '918778459305';

export default function EnquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    pickupArea: '',
    carType: 'Manual',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const buildWhatsAppUrl = () => {
    const message =
      `Hi Fastdriveee, I want to book my driving slot!\n\n` +
      `Name: ${formData.fullName}\n` +
      `Mobile: ${formData.mobile}\n` +
      `Pickup Area: ${formData.pickupArea}\n` +
      `Car Type: ${formData.carType}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.mobile.trim()) return;
    const waUrl = buildWhatsAppUrl();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 85,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#00A872', '#10B981', '#34D399', '#FFFFFF'],
      });
    } catch {
      // ignore
    }
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            className="relative w-full max-w-md bg-[#080D0B] border border-[#24342D] rounded-3xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,168,114,0.22)] overflow-hidden my-6"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#00A872]" />

            <button
              onClick={onClose}
              aria-label="Close enquiry popup"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0C1411] border border-[#24342D] text-gray-400 hover:text-white hover:border-[#00A872] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {!submitted ? (
              <div>
                <div className="mb-5">
                  <BrandLogo size="sm" />
                  <h3 className="font-display font-black italic text-2xl text-white mt-3">
                    Book your slot
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    Tell us where to pick you up — your booking opens directly in WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                  />

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    placeholder="Mobile number"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })
                    }
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Pickup area"
                    value={formData.pickupArea}
                    onChange={(e) => setFormData({ ...formData, pickupArea: e.target.value })}
                    className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3 text-[16px] sm:text-sm text-white placeholder-gray-500 focus:outline-none"
                  />

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#00A872] mb-1">
                      Car type
                    </label>
                    <select
                      value={formData.carType}
                      onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3 text-[16px] sm:text-sm text-white focus:outline-none"
                    >
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                      <option value="Own Car (Manual)">Own Car (Manual)</option>
                      <option value="Own Car (Automatic)">Own Car (Automatic)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="group w-full py-3.5 px-6 rounded-full bg-[#00A872] hover:bg-[#009464] text-black font-display font-black italic text-[15px] flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(0,168,114,0.3)] transition-all cursor-pointer mt-2 min-h-[48px]"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 text-black" />
                    <RollText text="Book your slot" />
                    <RollArrow className="w-4 h-4 text-black" />
                  </button>

                  <div className="pt-1 text-center">
                    <a
                      href="tel:+918778459305"
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-gray-300 hover:text-[#00A872] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#00A872]" />
                      <span>Or call +91 87784 59305</span>
                    </a>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-6 text-center space-y-3.5">
                <div className="w-14 h-14 rounded-full bg-[#00A872]/15 text-[#00A872] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black italic text-xl text-white">
                  Booking Sent to WhatsApp!
                </h3>
                <p className="text-xs sm:text-sm text-gray-300">
                  Slot details for {formData.pickupArea} prepared for <strong className="text-[#00A872]">+91 87784 59305</strong>.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-black font-display font-bold italic text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 text-black" />
                  <span>Open WhatsApp Chat</span>
                </a>
                <div>
                  <button
                    onClick={onClose}
                    className="text-xs text-gray-500 hover:text-gray-300 underline pt-2"
                  >
                    Close window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
