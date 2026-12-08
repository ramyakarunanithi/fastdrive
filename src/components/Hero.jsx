import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation, ShieldCheck } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';
import WhatsAppIcon from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function Hero({ onOpenEnquiry }) {
  const heroRef = useRef(null);
  const wordRefs = useRef([]);
  const stageRef = useRef(null);
  const roadGuideRef = useRef(null);
  const progressStrokeRef = useRef(null);
  const carGroupRef = useRef(null);
  const statsRef = useRef([]);
  const [activePhase, setActivePhase] = useState(0);

  const line1 = ['Master', 'your', 'drive.'];
  const line2 = ['Own', 'every', 'street.'];

  const journeyPhases = [
    { step: '01', title: 'At Your Door' },
    { step: '02', title: 'Real Traffic' },
    { step: '03', title: 'Solo Freedom' },
  ];

  const proofStats = [
    { value: '1,500+', label: 'Confident Solo Drivers' },
    { value: '1-on-1', label: 'Personal Coach Focus' },
    { value: '6 AM – 8 PM', label: 'Doorstep Flexibility' },
  ];

  useEffect(() => {
    let observer;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRefs.current,
        { opacity: 0, y: 36, rotateX: -30 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          delay: 0.08,
        }
      );

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            delay: 0.22,
          }
        );
      }

      const validStats = statsRef.current.filter(Boolean);
      if (validStats.length > 0) {
        gsap.fromTo(
          validStats,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
            delay: 0.5,
          }
        );
      }

      const guide = roadGuideRef.current;
      const stroke = progressStrokeRef.current;
      const car = carGroupRef.current;

      if (guide && stroke && car) {
        const len = guide.getTotalLength();
        // Precompute 160-point Lookup Table once so animation NEVER calls getPointAtLength() during scroll/frames
        const SAMPLES = 160;
        const lut = new Array(SAMPLES + 1);
        for (let i = 0; i <= SAMPLES; i++) {
          const d = (len * i) / SAMPLES;
          const pt = guide.getPointAtLength(d);
          const next = guide.getPointAtLength(Math.min(len, d + 4));
          const angle = (Math.atan2(next.y - pt.y, next.x - pt.x) * 180) / Math.PI;
          lut[i] = { x: pt.x, y: pt.y, angle };
        }

        stroke.style.strokeDasharray = `${len}`;
        stroke.style.strokeDashoffset = `${len}`;

        const tracker = { progress: 0 };
        let lastPhase = -1;

        const carTween = gsap.to(tracker, {
          progress: 1,
          duration: 5.5,
          repeat: -1,
          ease: 'power1.inOut',
          repeatDelay: 0.35,
          onUpdate: () => {
            const p = tracker.progress;
            const exactIdx = p * SAMPLES;
            const idx0 = Math.min(SAMPLES - 1, Math.floor(exactIdx));
            const frac = exactIdx - idx0;
            const a = lut[idx0];
            const b = lut[idx0 + 1];

            const x = a.x + (b.x - a.x) * frac;
            const y = a.y + (b.y - a.y) * frac;
            const angle = a.angle + (b.angle - a.angle) * frac;
            const microBounce = Math.sin(p * Math.PI * 10) * 1.0;

            stroke.style.strokeDashoffset = `${len * (1 - p)}`;
            car.setAttribute(
              'transform',
              `translate(${x.toFixed(2)}, ${(y + microBounce).toFixed(2)}) rotate(${angle.toFixed(2)})`
            );

            const nextPhase = p < 0.35 ? 0 : p < 0.72 ? 1 : 2;
            if (nextPhase !== lastPhase) {
              lastPhase = nextPhase;
              setActivePhase(nextPhase);
            }
          },
        });

        // Pause Hero car animation automatically when scrolled offscreen for buttery 60fps page scrolling
        if (stageRef.current && typeof IntersectionObserver !== 'undefined') {
          observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                carTween.resume();
              } else {
                carTween.pause();
              }
            },
            { threshold: 0.05 }
          );
          observer.observe(stageRef.current);
        }
      }
    }, heroRef);

    return () => {
      if (observer) observer.disconnect();
      ctx.revert();
    };
  }, []);

  let wordIdx = 0;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-black pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Zero-filter radial gradient ambient glows (no heavy blur shader lag on mobile!) */}
      <div
        className="absolute -top-28 -left-24 w-[420px] h-[420px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,168,114,0.16) 0%, rgba(0,0,0,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[380px] h-[340px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,168,114,0.12) 0%, rgba(0,0,0,0) 70%)',
        }}
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Headline, Copy, CTAs & Proof Metrics */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1411] border border-[#24342D] text-[#00A872] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#00A872] animate-ping" />
              <span>Private 1-on-1 Doorstep Mentorship • Chennai</span>
            </motion.div>

            <h1 className="perspective-1000 font-display font-black italic tracking-tight text-[34px] xs:text-[40px] sm:text-[52px] xl:text-[60px] leading-[1.06] text-white">
              <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3.5">
                {line1.map((w) => {
                  const idx = wordIdx++;
                  return (
                    <span
                      key={idx}
                      ref={(el) => (wordRefs.current[idx] = el)}
                      className="inline-block group cursor-default"
                    >
                      <RollText text={w} stagger />
                    </span>
                  );
                })}
              </span>
              <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3.5 bg-gradient-to-r from-[#00A872] via-[#10B981] to-[#34D399] bg-clip-text text-transparent">
                {line2.map((w) => {
                  const idx = wordIdx++;
                  return (
                    <span
                      key={idx}
                      ref={(el) => (wordRefs.current[idx] = el)}
                      className="inline-block group cursor-default text-[#00A872]"
                    >
                      <RollText text={w} stagger />
                    </span>
                  );
                })}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.5 }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-gray-300 max-w-xl leading-relaxed"
            >
              A well-experienced personal mentor comes right to your doorstep — coaching you calmly in your car on real Chennai streets until solo driving feels effortless.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.45 }}
              className="mt-6 sm:mt-8 flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 w-full xs:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenEnquiry}
                className="group inline-flex items-center justify-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-extrabold italic text-[15px] sm:text-base px-7 py-3.5 sm:py-4 rounded-full shadow-[0_0_30px_rgba(0,168,114,0.35)] transition-all cursor-pointer min-h-[48px]"
              >
                <WhatsAppIcon className="w-4.5 h-4.5 text-black" />
                <RollText text="Book your slot" />
                <RollArrow className="w-4 h-4 text-black" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#road"
                className="group inline-flex items-center justify-center gap-2 bg-[#0C1411] hover:bg-[#14201B] text-white border border-[#24342D] hover:border-[#00A872]/60 font-display font-bold italic text-[15px] sm:text-base px-7 py-3.5 sm:py-4 rounded-full transition-all min-h-[48px]"
              >
                <RollText text="See how it works" />
                <RollArrow className="w-4 h-4 text-[#00A872]" />
              </motion.a>
            </motion.div>

            {/* Clean Inline Proof Metrics Strip */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#1C2B24] grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg">
              {proofStats.map((item, idx) => (
                <div
                  key={item.label}
                  ref={(el) => (statsRef.current[idx] = el)}
                  className={idx > 0 ? 'pl-3 sm:pl-5 border-l border-[#1C2B24]' : ''}
                >
                  <div className="font-display font-black italic text-base xs:text-lg sm:text-xl xl:text-[22px] text-white leading-tight whitespace-nowrap">
                    {item.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Luxury Automotive Backdrop + Smooth GPU-Optimized Route Stage */}
          <div ref={stageRef} className="lg:col-span-6 w-full will-change-transform">
            <div className="relative rounded-3xl border border-[#24342D] bg-[#080D0B] shadow-[0_24px_80px_rgba(0,168,114,0.16)] overflow-hidden">
              {/* Atmospheric Driver Cockpit Photography Backdrop */}
              <div className="relative h-44 sm:h-52 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85"
                  alt="Personal 1-on-1 driving mentorship inside your car"
                  className="w-full h-full object-cover object-center brightness-75 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-[#080D0B]" />

                {/* Lightweight Badges (no heavy backdrop-blur overhead on mobile scroll) */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-[#24342D] text-[11px] font-bold text-white">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00A872]" />
                    <span>Train in Your Own Car</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-[#00A872]/40 text-[11px] font-mono text-[#34D399]">
                    <Navigation className="w-3 h-3" />
                    <span>{journeyPhases[activePhase].title}</span>
                  </span>
                </div>

                {/* Quote Overlay */}
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-200 italic">
                    “Real road confidence starts right on your own street.”
                  </p>
                </div>
              </div>

              {/* Integrated Animated Curved Road + Big Bold Car */}
              <div className="px-4 sm:px-6 pt-2 pb-5">
                <svg
                  viewBox="0 0 500 130"
                  className="w-full h-32 xs:h-36 sm:h-40 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="heroRoadGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00A872" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="carAura" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00A872" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <path
                    d="M 35 88 C 120 22, 200 112, 260 66 C 325 18, 398 98, 465 46"
                    fill="none"
                    stroke="#24342D"
                    strokeWidth="60"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 35 88 C 120 22, 200 112, 260 66 C 325 18, 398 98, 465 46"
                    fill="none"
                    stroke="#0A110E"
                    strokeWidth="52"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 35 88 C 120 22, 200 112, 260 66 C 325 18, 398 98, 465 46"
                    fill="none"
                    stroke="#2E453B"
                    strokeWidth="2.5"
                    strokeDasharray="10 10"
                  />
                  <path
                    ref={roadGuideRef}
                    d="M 35 88 C 120 22, 200 112, 260 66 C 325 18, 398 98, 465 46"
                    fill="none"
                    stroke="transparent"
                    strokeWidth="1"
                  />
                  <path
                    ref={progressStrokeRef}
                    d="M 35 88 C 120 22, 200 112, 260 66 C 325 18, 398 98, 465 46"
                    fill="none"
                    stroke="url(#heroRoadGlow)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />

                  <circle
                    cx="35"
                    cy="88"
                    r="8"
                    fill={activePhase === 0 ? '#00A872' : '#0C1411'}
                    stroke="#00A872"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="260"
                    cy="66"
                    r="8"
                    fill={activePhase >= 1 ? '#00A872' : '#0C1411'}
                    stroke="#00A872"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="465"
                    cy="46"
                    r="8.5"
                    fill={activePhase === 2 ? '#34D399' : '#0C1411'}
                    stroke="#00A872"
                    strokeWidth="2.5"
                  />

                  {/* Big Bold Sculpted Car */}
                  <g ref={carGroupRef} transform="translate(35, 88)">
                    <g transform="scale(1.18)">
                      <ellipse cx="0" cy="0" rx="46" ry="26" fill="url(#carAura)" />
                      <line x1="-38" y1="-9" x2="-58" y2="-9" stroke="#00A872" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
                      <line x1="-38" y1="9" x2="-54" y2="9" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
                      <polygon points="32,-8 90,-24 90,24 32,8" fill="url(#beamGrad)" />
                      <rect x="-33" y="-14" width="68" height="31" rx="11" fill="#000000" opacity="0.65" />
                      <rect x="6" y="-19" width="6" height="4" rx="1.5" fill="#E2E8F0" />
                      <rect x="6" y="15" width="6" height="4" rx="1.5" fill="#E2E8F0" />
                      <path
                        d="M -30 -14 L 18 -14 C 28 -14, 34 -9, 34 0 C 34 9, 28 14, 18 14 L -30 14 C -34 14, -36 10, -36 0 C -36 -10, -34 -14, -30 -14 Z"
                        fill="#F8FAFC"
                        stroke="#00A872"
                        strokeWidth="2.2"
                      />
                      <line x1="15" y1="-8" x2="29" y2="-6" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
                      <line x1="15" y1="8" x2="29" y2="6" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
                      <path
                        d="M -21 -10 L 8 -10 C 14 -10, 17 -6, 17 0 C 17 6, 14 10, 8 10 L -21 10 C -24 10, -25 7, -25 0 C -25 -7, -24 -10, -21 -10 Z"
                        fill="#0C1411"
                      />
                      <path
                        d="M 5 -8.5 C 11 -8.5, 14.5 -5, 14.5 0 C 14.5 5, 11 8.5, 5 8.5 L 9 0 Z"
                        fill="#00A872"
                        opacity="0.88"
                      />
                      <rect x="-22" y="-7.5" width="6" height="15" rx="2" fill="#1E293B" />
                      <rect x="30" y="-10.5" width="4.5" height="5.5" rx="2" fill="#34D399" />
                      <rect x="30" y="5" width="4.5" height="5.5" rx="2" fill="#34D399" />
                      <rect x="-36.5" y="-10" width="3" height="5.5" rx="1" fill="#EF4444" />
                      <rect x="-36.5" y="4.5" width="3" height="5.5" rx="1" fill="#EF4444" />
                    </g>
                  </g>
                </svg>

                {/* Synced 3-Step Micro Strip */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#1C2B24]">
                  {journeyPhases.map((phase, idx) => {
                    const isCurrent = activePhase === idx;
                    return (
                      <div
                        key={phase.step}
                        className={`rounded-xl px-2 py-2 border text-center transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-[#0C1813] border-[#00A872] text-[#34D399]'
                            : 'bg-[#050806] border-[#1C2B24] text-gray-400'
                        }`}
                      >
                        <span className="text-[10px] font-mono font-bold block sm:inline sm:mr-1 opacity-80">
                          {phase.step}
                        </span>
                        <span className="font-display font-bold italic text-[11px] sm:text-xs">
                          {phase.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
