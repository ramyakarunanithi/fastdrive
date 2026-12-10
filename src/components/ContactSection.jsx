import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { Phone, MapPin, CheckCircle2 } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';
import WhatsAppIcon from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = '918778459305';

export default function ContactSection() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    pickupArea: '',
    carType: 'Manual',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current && formRef.current) {
        gsap.fromTo(
          [leftRef.current, formRef.current],
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
        particleCount: 80,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#00A872', '#10B981', '#34D399', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    // Open WhatsApp app / web with booking message to +91 87784 59305
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-black border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading & Direct Contact Details */}
          <div ref={leftRef} className="lg:col-span-5">
            <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2.5">
              START YOUR SESSIONS
            </span>
            <h2 className="font-display font-black italic text-[30px] xs:text-[36px] sm:text-[44px] text-white leading-[1.12] tracking-tight">
              Book your first <span className="text-[#00A872]">lesson.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed max-w-md">
              Fill in your details and tap Book Your Slot to send your request straight to our WhatsApp coordinator for fast scheduling.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+918778459305"
                className="flex items-center gap-3.5 text-base sm:text-lg font-medium text-white hover:text-[#00A872] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#0C1411] border border-[#24342D] flex items-center justify-center text-[#00A872]">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <span>+91 87784 59305</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hi Fastdriveee, I would like to book my doorstep driving slot.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-base sm:text-lg font-medium text-white hover:text-[#25D366] transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#0C1411] border border-[#24342D] flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <span>Message on WhatsApp</span>
              </a>

              <div className="flex items-center gap-3.5 text-base sm:text-lg font-medium text-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#0C1411] border border-[#24342D] flex items-center justify-center text-[#00A872]">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Card */}
          <div ref={formRef} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#070B09] border border-[#1C2B24] p-6 sm:p-8 lg:p-10 shadow-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3.5 text-[16px] sm:text-[15px] text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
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
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3.5 text-[16px] sm:text-[15px] text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Pickup area"
                      value={formData.pickupArea}
                      onChange={(e) => setFormData({ ...formData, pickupArea: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3.5 text-[16px] sm:text-[15px] text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-medium text-[#00A872] mb-1.5 px-1">
                      Car type
                    </label>
                    <select
                      value={formData.carType}
                      onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
                      className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-4 py-3.5 text-[16px] sm:text-[15px] text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                      <option value="Own Car (Manual)">Own Car (Manual)</option>
                      <option value="Own Car (Automatic)">Own Car (Automatic)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="group w-full py-4 px-6 rounded-full bg-[#00A872] hover:bg-[#009464] text-black font-display font-black italic text-base sm:text-[17px] flex items-center justify-center gap-2.5 shadow-[0_0_28px_rgba(0,168,114,0.3)] transition-all cursor-pointer min-h-[52px]"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-black" />
                    <RollText text="Book your slot" />
                    <RollArrow className="w-4.5 h-4.5 text-black" />
                  </button>

                  <div className="pt-1 text-center">
                    <a
                      href="tel:+918778459305"
                      className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-gray-300 hover:text-[#00A872] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#00A872]" />
                      <span>Or call +91 87784 59305</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#00A872]/15 border border-[#00A872]/40 text-[#00A872] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black italic text-2xl text-white">
                    Slot Ready for WhatsApp, {formData.fullName}!
                  </h3>
                  <p className="text-sm text-gray-300 max-w-sm mx-auto">
                    Sending your request for <strong className="text-white">{formData.pickupArea}</strong> ({formData.carType}) to <strong className="text-[#00A872]">+91 87784 59305</strong>.
                  </p>
                  <div className="pt-2 flex flex-col items-center gap-3">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-black font-display font-bold italic text-sm transition-colors"
                    >
                      <WhatsAppIcon className="w-4.5 h-4.5 text-black" />
                      <span>Send Booking on WhatsApp</span>
                    </a>
                    <a
                      href="tel:+918778459305"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#00A872] hover:underline"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Or call +91 87784 59305</span>
                    </a>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="block mx-auto text-xs text-gray-500 hover:text-gray-300 underline pt-2"
                  >
                    Edit details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
