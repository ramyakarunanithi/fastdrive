import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#050806] text-gray-300 pt-12 pb-24 sm:pb-20 border-t border-[#1C2B24]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#1C2B24]">
          <div>
            <BrandLogo />
            <p className="text-xs sm:text-sm text-gray-400 mt-2">
              Doorstep 1-on-1 driving instruction across Chennai.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm">
            <a
              href="tel:+918778459305"
              className="inline-flex items-center gap-1.5 text-gray-200 hover:text-[#00A872] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#00A872]" />
              <span>+91 87784 59305</span>
            </a>
            <a
              href="https://wa.me/918778459305"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-200 hover:text-[#25D366] transition-colors font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
            <a
              href="mailto:fastdriveeetraining@gmail.com"
              className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#00A872] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#00A872]" />
              <span>fastdriveeetraining@gmail.com</span>
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-full bg-[#0C1411] border border-[#24342D] hover:border-[#00A872] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-[#00A872]" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#00A872]" />
            <span>Chennai, Tamil Nadu • 6:00 AM – 8:00 PM Daily</span>
          </div>
          <p>© {new Date().getFullYear()} Fastdriveee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
