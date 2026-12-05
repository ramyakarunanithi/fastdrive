import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

export default function PackagesSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  // Clean packages: zero licence / paperwork / mock test mentions
  const packages = [
    {
      name: 'Starter',
      badge: 'For first-timers',
      price: '₹6,500',
      sessions: '10 Sessions • 45 Mins Each',
      desc: 'Steering precision, clutch control, gear transitions, and calm confidence on quiet streets near your home.',
      highlights: [
        'Doorstep pickup & drop',
        '1-on-1 well-experienced mentor',
        'Quiet street fundamentals',
      ],
      featured: false,
    },
    {
      name: 'Road Ready',
      badge: 'Most booked',
      price: '₹11,900',
      sessions: '20 Sessions • 45 Mins Each',
      desc: 'City traffic composure, narrow lanes, busy junctions, parallel & reverse parking, slopes, and night driving.',
      highlights: [
        'Everything in Starter +',
        'Peak Chennai traffic practice',
        'Tight parking & flyover stops',
      ],
      featured: true,
    },
    {
      name: 'Solo Pro',
      badge: 'Complete mastery',
      price: '₹16,500',
      sessions: '30 Sessions • 45 Mins Each',
      desc: 'High-speed highway lane discipline, safe overtaking, heavy traffic mastery, and full independent driving.',
      highlights: [
        'Everything in Road Ready +',
        'OMR & GST Highway sessions',
        'Solo observation & confidence pass',
      ],
      featured: false,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 45, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-[#050806] border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2.5">
            TRAINING PACKAGES
          </span>
          <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[48px] text-white leading-[1.12] tracking-tight">
            Pick how far you{' '}
            <span className="text-[#00A872]">want to go.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.name}
              ref={(el) => (cardsRef.current[idx] = el)}
              className={`group relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1.5 ${
                pkg.featured
                  ? 'bg-[#0C1411] border-[#00A872] shadow-[0_20px_50px_rgba(0,168,114,0.16)]'
                  : 'bg-[#080D0B] border-[#1C2B24] hover:border-[#24342D]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      pkg.featured
                        ? 'bg-[#00A872] text-black'
                        : 'bg-[#0C1411] text-[#00A872] border border-[#24342D]'
                    }`}
                  >
                    {pkg.featured && <Sparkles className="w-3 h-3" />}
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="font-display font-black italic text-2xl sm:text-[28px] text-white">
                  {pkg.name}
                </h3>
                <p className="text-xs font-mono text-[#00A872] mt-1">{pkg.sessions}</p>

                <div className="mt-5 mb-4 pb-5 border-b border-[#1C2B24]">
                  <span className="font-display font-black italic text-3xl sm:text-4xl text-white">
                    {pkg.price}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-gray-300 leading-relaxed">
                  {pkg.desc}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pkg.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-gray-300"
                    >
                      <span className="w-4.5 h-4.5 rounded-full bg-[#00A872]/15 text-[#00A872] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenEnquiry}
                className={`group/btn mt-8 w-full py-3.5 px-5 rounded-full font-display font-bold italic text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[48px] ${
                  pkg.featured
                    ? 'bg-[#00A872] hover:bg-[#009464] text-black shadow-[0_0_20px_rgba(0,168,114,0.3)]'
                    : 'bg-[#0C1411] hover:bg-[#00A872] text-white hover:text-black border border-[#24342D] hover:border-[#00A872]'
                }`}
              >
                <RollText text={`Choose ${pkg.name}`} />
                <RollArrow className="w-4 h-4 text-current" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
