import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onOpenEnquiry }) {
  const heroRef = useRef(null);
  const wordRefs = useRef([]);
  const stageRef = useRef(null);
  const roadGuideRef = useRef(null);
  const progressStrokeRef = useRef(null);
  const carGroupRef = useRef(null);
  const [activePhase, setActivePhase] = useState(0);

  const line1 = ['Learn', 'to', 'drive'];
  const line2 = ['without', 'leaving'];
  const line3 = ['your', 'street.'];

  const journeyPhases = [
    { step: '01', title: 'Your Doorstep' },
    { step: '02', title: 'City Traffic' },
    { step: '03', title: 'Solo Confidence' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRefs.current,
        { opacity: 0, y: 36, rotateX: -30 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.055,
          ease: 'power3.out',
          delay: 0.08,
        }
      );

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 26, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            delay: 0.28,
          }
        );
      }

      const guide = roadGuideRef.current;
      const stroke = progressStrokeRef.current;
      const car = carGroupRef.current;

      if (guide && stroke && car) {
        const len = guide.getTotalLength();
        gsap.set(stroke, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });

        const tracker = { progress: 0 };
        let lastPhase = -1;

        gsap.to(tracker, {
          progress: 1,
          duration: 5.5,
          repeat: -1,
          ease: 'power1.inOut',
          repeatDelay: 0.35,
          onUpdate: () => {
            const p = tracker.progress;
            const currentLen = len * p;
            const pt = guide.getPointAtLength(currentLen);
            const lookAhead = guide.getPointAtLength(Math.min(len, currentLen + 4));
            const angle = (Math.atan2(lookAhead.y - pt.y, lookAhead.x - pt.x) * 180) / Math.PI;
            const microBounce = Math.sin(p * Math.PI * 10) * 1.1;

            gsap.set(stroke, { strokeDashoffset: len * (1 - p) });
            gsap.set(car, {
              attr: {
                transform: `translate(${pt.x}, ${pt.y + microBounce}) rotate(${angle})`,
              },
            });

            const nextPhase = p < 0.35 ? 0 : p < 0.72 ? 1 : 2;
            if (nextPhase !== lastPhase) {
              lastPhase = nextPhase;
              setActivePhase(nextPhase);
            }
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  let wordIdx = 0;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-black pt-8 pb-12 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-20"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[280px] bg-[#00A872]/14 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Concise Editorial Hero Copy */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1411] border border-[#24342D] text-[#00A872] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#00A872] animate-ping" />
            <span>1-on-1 Doorstep Driving • Chennai</span>
          </motion.div>

          <h1 className="perspective-1000 font-display font-black italic tracking-tight text-[32px] xs:text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.08] text-white">
            <span className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5">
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
            <span className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5">
              {line2.map((w) => {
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
            <span className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5 text-[#00A872]">
              {line3.map((w) => {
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
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
            className="mt-4 sm:mt-5 text-[14.5px] sm:text-[17px] text-gray-300 max-w-xl leading-relaxed"
          >
            Well-experienced instructors arrive at your doorstep at your chosen time — learn calmly on real Chennai roads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.45 }}
            className="mt-6 sm:mt-7 flex flex-col xs:flex-row items-stretch xs:items-center justify-center gap-3 w-full xs:w-auto"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenEnquiry}
              className="group inline-flex items-center justify-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-extrabold italic text-[15px] px-7 py-3.5 rounded-full shadow-[0_0_26px_rgba(0,168,114,0.32)] transition-all cursor-pointer min-h-[48px]"
            >
              <RollText text="Book a lesson" />
              <RollArrow className="w-4 h-4 text-black" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#road"
              className="group inline-flex items-center justify-center gap-2 bg-[#0C1411] hover:bg-[#14201B] text-white border border-[#24342D] hover:border-[#00A872]/60 font-display font-bold italic text-[15px] px-7 py-3.5 rounded-full transition-all min-h-[48px]"
            >
              <RollText text="See how it works" />
              <RollArrow className="w-4 h-4 text-[#00A872]" />
            </motion.a>
          </motion.div>
        </div>

        {/* Sleek Minimal Road Animation Stage — Large Bold Car even on 360px Mobile! */}
        <div ref={stageRef} className="mt-10 sm:mt-12 max-w-4xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-to-b from-[#0C1411] to-[#050806] border border-[#24342D] p-4 sm:p-6 shadow-[0_20px_70px_rgba(0,168,114,0.1)] overflow-hidden">
            {/* Compact Status Bar */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1C2B24]">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-gray-300">
                <span className="w-2 h-2 rounded-full bg-[#00A872] animate-pulse" />
                <span>6 AM – 8 PM • Manual &amp; Automatic</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#00A872]/10 border border-[#00A872]/30 text-[11px] font-mono text-[#34D399]">
                <Navigation className="w-3 h-3" />
                <span>{journeyPhases[activePhase].title}</span>
              </span>
            </div>

            {/* Compact ViewBox (520x135) makes the car HUGE & crystal clear on mobile AND laptop */}
            <div className="relative py-4 sm:py-5">
              <svg
                viewBox="0 0 520 135"
                className="w-full h-36 xs:h-40 sm:h-44 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroRoadGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00A872" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.58" />
                    <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="carAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00A872" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Road outer border */}
                <path
                  d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
                  fill="none"
                  stroke="#24342D"
                  strokeWidth="62"
                  strokeLinecap="round"
                />
                {/* Road inner asphalt */}
                <path
                  d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
                  fill="none"
                  stroke="#0A110E"
                  strokeWidth="54"
                  strokeLinecap="round"
                />
                {/* Dashed center stripes */}
                <path
                  d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
                  fill="none"
                  stroke="#2E453B"
                  strokeWidth="2.5"
                  strokeDasharray="10 10"
                />
                <path
                  ref={roadGuideRef}
                  d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
                  fill="none"
                  stroke="transparent"
                  strokeWidth="1"
                />
                <path
                  ref={progressStrokeRef}
                  d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
                  fill="none"
                  stroke="url(#heroRoadGlow)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Waypoint Dots */}
                <circle
                  cx="38"
                  cy="92"
                  r="8.5"
                  fill={activePhase === 0 ? '#00A872' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />
                <circle
                  cx="275"
                  cy="68"
                  r="8.5"
                  fill={activePhase >= 1 ? '#00A872' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />
                <circle
                  cx="482"
                  cy="48"
                  r="9"
                  fill={activePhase === 2 ? '#34D399' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />

                {/* EXTRA-BOLD SCULPTED CAR (~84x38 in compact 520 viewBox = very large & clear on phone!) */}
                <g ref={carGroupRef} transform="translate(38, 92)">
                  <g transform="scale(1.18)">
                    <ellipse cx="0" cy="0" rx="46" ry="26" fill="url(#carAura)" />
                    <line x1="-38" y1="-9" x2="-58" y2="-9" stroke="#00A872" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
                    <line x1="-38" y1="9" x2="-54" y2="9" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
                    <polygon points="32,-8 92,-24 92,24 32,8" fill="url(#beamGrad)" />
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
            </div>

            {/* Clean 3 Synced Phase Pills (concise & clean, zero clutter) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-[#1C2B24]">
              {journeyPhases.map((phase, idx) => {
                const isCurrent = activePhase === idx;
                return (
                  <div
                    key={phase.step}
                    className={`rounded-xl px-2.5 py-2 sm:px-4 sm:py-2.5 border text-center transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#0C1813] border-[#00A872] text-[#34D399]'
                        : 'bg-[#060A08] border-[#1C2B24] text-gray-400'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold block sm:inline sm:mr-1.5 opacity-80">
                      {phase.step}
                    </span>
                    <span className="font-display font-bold italic text-[11.5px] sm:text-sm">
                      {phase.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
