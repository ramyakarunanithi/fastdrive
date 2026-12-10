import React, { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import RollText from './RollText';
import RollArrow from './RollArrow';

export default function Navbar({ onOpenEnquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  // Notice: Programs/Packages, Cost Planner, and FAQ removed as requested
  const navLinks = [
    { name: 'Home', href: '#top' },
    { name: 'About', href: '#about' },
    { name: 'How It Works', href: '#road' },
    { name: 'Skills', href: '#skills' },
    { name: 'Why Us', href: '#why' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-black/95 md:backdrop-blur-md border-b border-[#1C2B24] py-3 shadow-[0_8px_30px_rgba(0,0,0,0.6)]'
            : 'bg-black/95 border-b border-[#1C2B24]/60 py-3.5'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#top" aria-label="Fastdriveee Home" className="group flex-shrink-0">
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group text-[13.5px] font-medium text-gray-300 hover:text-[#00A872] transition-colors py-1"
              >
                <RollText text={link.name} />
              </a>
            ))}
          </nav>

          {/* Desktop Actions + Live Chennai Clock */}
          <div className="hidden md:flex items-center gap-4">
            <div className="hidden xl:flex flex-col items-end text-right pr-2 border-r border-[#1C2B24]">
              <span className="text-[11px] font-semibold text-gray-400">Chennai, TN</span>
              <span className="text-[11px] font-mono text-[#00A872] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00A872] animate-pulse" />
                {currentTime || 'IST'}
              </span>
            </div>

            <a
              href="tel:+918778459305"
              className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold text-gray-200 hover:text-[#00A872] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00A872]" />
              <span>+91 87784 59305</span>
            </a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenEnquiry}
              className="group inline-flex items-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-[13.5px] px-4.5 py-2.5 rounded-full transition-all shadow-[0_0_20px_rgba(0,168,114,0.3)] cursor-pointer"
            >
              <RollText text="Enquire Now" />
              <RollArrow className="w-4 h-4 text-black" />
            </motion.button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2.5">
            <a
              href="tel:+918778459305"
              aria-label="Call 8778459305"
              className="w-9 h-9 rounded-full bg-[#0C1411] border border-[#24342D] flex items-center justify-center text-[#00A872]"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="w-10 h-10 rounded-xl bg-[#0C1411] border border-[#24342D] flex items-center justify-center text-white hover:border-[#00A872] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Bottom 3px Scroll Progress Line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#00A872] via-[#10B981] to-[#34D399] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[63px] z-30 bg-[#050806]/95 backdrop-blur-2xl border-b border-[#1C2B24] px-5 py-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-3 rounded-xl text-[15px] font-semibold text-gray-200 hover:bg-[#0C1411] hover:text-[#00A872] flex items-center justify-between transition-colors"
                >
                  <span>{link.name}</span>
                  <span className="text-xs text-[#00A872]">→</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-[#1C2B24] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3.5 px-5 rounded-full bg-[#00A872] text-black font-display font-bold italic text-[15px] shadow-[0_0_24px_rgba(0,168,114,0.35)]"
              >
                Book Your Slot
              </button>
              <div className="flex items-center justify-between text-xs text-gray-400 px-1 pt-1">
                <span>Chennai, TN • {currentTime}</span>
                <a href="tel:+918778459305" className="text-[#00A872] font-bold">
                  +91 8778459305
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
