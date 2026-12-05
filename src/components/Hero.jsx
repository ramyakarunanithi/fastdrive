import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, UserCheck, Compass, Navigation } from 'lucide-react';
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
  const featureCardsRef = useRef([]);
  const [activePhase, setActivePhase] = useState(0);

  const line1 = ['Learn', 'to', 'drive'];
  const line2 = ['without', 'leaving'];
  const line3 = ['your', 'street.'];

  const journeyPhases = [
    {
      step: '01',
      title: 'Your Doorstep',
      detail: 'Mentor arrives right at your gate on time',
    },
    {
      step: '02',
      title: 'City Traffic & Parking',
      detail: 'Calm street turns, signals & reverse bays',
    },
    {
      step: '03',
      title: 'Solo Confidence',
      detail: 'Drive independently anywhere in Chennai',
    },
  ];

  const keyHighlights = [
    { icon: MapPin, title: 'Doorstep Pickup', sub: 'Your Street, Chennai' },
    { icon: UserCheck, title: '1-on-1 Coaching', sub: 'Well-Experienced Mentors' },
    { icon: Clock, title: 'Flexible Slots', sub: '6 AM – 8 PM Daily' },
    { icon: Compass, title: 'Real Traffic', sub: 'Confidence Every Mile' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Word-by-word 3D headline entrance
      gsap.fromTo(
        wordRefs.current,
        { opacity: 0, y: 40, rotateX: -35 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          delay: 0.08,
        }
      );

      // 2. Stage entrance
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, y: 30, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }

      // 3. Staggered clean entrance for feature cards (aligned evenly, no uneven floating offset)
      const validCards = featureCardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            delay: 0.55,
          }
        );
      }

      // 4. True path-following car animation along the curved road!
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
          duration: 5.8,
          repeat: -1,
          ease: 'power1.inOut',
          repeatDelay: 0.35,
          onUpdate: () => {
            const p = tracker.progress;
            const currentLen = len * p;
            const pt = guide.getPointAtLength(currentLen);
            const lookAhead = guide.getPointAtLength(Math.min(len, currentLen + 4));
            const angle = (Math.atan2(lookAhead.y - pt.y, lookAhead.x - pt.x) * 180) / Math.PI;
            // Subtle breathing/suspension micro-bounce as car drives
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
      className="relative overflow-hidden bg-black pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      {/* Ambient Radial Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[320px] bg-[#00A872]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#00A872]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Hero Copy */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1411] border border-[#24342D] text-[#00A872] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4 sm:mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[#00A872] animate-ping" />
            <span>1-on-1 Doorstep Driving Mentorship • Chennai</span>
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}
            className="mt-4 sm:mt-6 text-[14.5px] sm:text-[17px] text-gray-300 max-w-2xl leading-relaxed px-1"
          >
            <span className="text-white font-medium italic">
              “Real road confidence isn’t built on empty grounds — it’s built right on your street.”
            </span>{' '}
            Well-experienced instructors arrive at your doorstep at your chosen time, and we take care of the rest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-6 sm:mt-8 flex flex-col xs:flex-row items-stretch xs:items-center justify-center gap-3.5 w-full xs:w-auto"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenEnquiry}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#00A872] hover:bg-[#009464] text-black font-display font-extrabold italic text-[15px] sm:text-base px-7 py-3.5 sm:py-4 rounded-full shadow-[0_0_28px_rgba(0,168,114,0.35)] transition-all cursor-pointer min-h-[48px]"
            >
              <RollText text="Book a lesson" />
              <RollArrow className="w-4.5 h-4.5 text-black" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#road"
              className="group inline-flex items-center justify-center gap-2 bg-[#0C1411] hover:bg-[#14201B] text-white border border-[#24342D] hover:border-[#00A872]/60 font-display font-bold italic text-[15px] sm:text-base px-7 py-3.5 sm:py-4 rounded-full transition-all min-h-[48px]"
            >
              <RollText text="See how it works" />
              <RollArrow className="w-4.5 h-4.5 text-[#00A872]" />
            </motion.a>
          </motion.div>
        </div>

        {/* RESPONSIVE LIVE DRIVING ROUTE COCKPIT SHOWCASE (Laptop & Mobile Polished) */}
        <div ref={stageRef} className="mt-10 sm:mt-14 max-w-5xl mx-auto">
          <div className="relative rounded-3xl bg-gradient-to-b from-[#0C1411] via-[#070C0A] to-[#040706] border border-[#24342D] p-4 sm:p-7 lg:p-8 shadow-[0_24px_80px_rgba(0,168,114,0.12)] overflow-hidden">
            {/* Subtle top-edge ambient glow */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#00A872]/70 to-transparent" />

            {/* Top HUD Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1C2B24]">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-gray-200">
                <span className="w-2 h-2 rounded-full bg-[#00A872] animate-pulse" />
                <span>Live Doorstep Route Progression</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00A872]/10 border border-[#00A872]/30 text-[#34D399]">
                  <Navigation className="w-3 h-3" />
                  <span>Active: {journeyPhases[activePhase].title}</span>
                </span>
              </div>
            </div>

            {/* Bold Responsive Road Vector with Larger Sculpted Car */}
            <div className="relative py-5 sm:py-7">
              <svg
                viewBox="0 0 640 145"
                className="w-full h-32 xs:h-36 sm:h-40 md:h-44 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroRoadGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00A872" stopOpacity="0.4" />
                    <stop offset="60%" stopColor="#00A872" stopOpacity="1" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="beamGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="carAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00A872" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Outer road edge */}
                <path
                  d="M 42 95 C 160 28, 260 125, 345 72 C 430 18, 520 105, 598 52"
                  fill="none"
                  stroke="#24342D"
                  strokeWidth="58"
                  strokeLinecap="round"
                />
                {/* Asphalt surface */}
                <path
                  d="M 42 95 C 160 28, 260 125, 345 72 C 430 18, 520 105, 598 52"
                  fill="none"
                  stroke="#0A110E"
                  strokeWidth="50"
                  strokeLinecap="round"
                />
                {/* Dashed lane line */}
                <path
                  d="M 42 95 C 160 28, 260 125, 345 72 C 430 18, 520 105, 598 52"
                  fill="none"
                  stroke="#2E453B"
                  strokeWidth="2.5"
                  strokeDasharray="11 11"
                />
                {/* Invisible guide path */}
                <path
                  ref={roadGuideRef}
                  d="M 42 95 C 160 28, 260 125, 345 72 C 430 18, 520 105, 598 52"
                  fill="none"
                  stroke="transparent"
                  strokeWidth="1"
                />
                {/* Active glowing route trace synced to car */}
                <path
                  ref={progressStrokeRef}
                  d="M 42 95 C 160 28, 260 125, 345 72 C 430 18, 520 105, 598 52"
                  fill="none"
                  stroke="url(#heroRoadGlow)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Start, Mid & End Milestone Dots right ON the road */}
                <circle
                  cx="42"
                  cy="95"
                  r={activePhase >= 0 ? '9' : '7'}
                  fill={activePhase === 0 ? '#00A872' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />
                <circle
                  cx="345"
                  cy="72"
                  r={activePhase >= 1 ? '9' : '7'}
                  fill={activePhase >= 1 ? '#00A872' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />
                <circle
                  cx="598"
                  cy="52"
                  r={activePhase === 2 ? '10' : '7.5'}
                  fill={activePhase === 2 ? '#34D399' : '#0C1411'}
                  stroke="#00A872"
                  strokeWidth="2.5"
                />

                {/* Bold Detailed Sculpted Car — clearly visible on Mobile & Laptop */}
                <g ref={carGroupRef} transform="translate(42, 95)">
                  {/* Subtle emerald ambient underglow */}
                  <ellipse cx="0" cy="0" rx="44" ry="24" fill="url(#carAura)" />
                  {/* Dual motion trail streaks */}
                  <line x1="-38" y1="-9" x2="-58" y2="-9" stroke="#00A872" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                  <line x1="-38" y1="9" x2="-54" y2="9" stroke="#34D399" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
                  {/* LED Headlight Cone */}
                  <polygon points="32,-8 96,-26 96,26 32,8" fill="url(#beamGrad)" />
                  {/* Drop shadow */}
                  <rect x="-33" y="-14" width="68" height="31" rx="11" fill="#000000" opacity="0.65" />
                  {/* Side Mirrors */}
                  <rect x="6" y="-19" width="6" height="4" rx="1.5" fill="#E2E8F0" />
                  <rect x="6" y="15" width="6" height="4" rx="1.5" fill="#E2E8F0" />
                  {/* Sculpted Aerodynamic Car Chassis */}
                  <path
                    d="M -30 -14 L 18 -14 C 28 -14, 34 -9, 34 0 C 34 9, 28 14, 18 14 L -30 14 C -34 14, -36 10, -36 0 C -36 -10, -34 -14, -30 -14 Z"
                    fill="#F8FAFC"
                    stroke="#00A872"
                    strokeWidth="2.2"
                  />
                  {/* Hood Accent Creases */}
                  <line x1="15" y1="-8" x2="29" y2="-6" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="15" y1="8" x2="29" y2="6" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
                  {/* Panoramic Dark Glass Cabin */}
                  <path
                    d="M -21 -10 L 8 -10 C 14 -10, 17 -6, 17 0 C 17 6, 14 10, 8 10 L -21 10 C -24 10, -25 7, -25 0 C -25 -7, -24 -10, -21 -10 Z"
                    fill="#0C1411"
                  />
                  {/* Sloped Front Windshield Reflection */}
                  <path
                    d="M 5 -8.5 C 11 -8.5, 14.5 -5, 14.5 0 C 14.5 5, 11 8.5, 5 8.5 L 9 0 Z"
                    fill="#00A872"
                    opacity="0.82"
                  />
                  {/* Rear Window */}
                  <rect x="-22" y="-7.5" width="6" height="15" rx="2" fill="#1E293B" />
                  {/* LED Headlights */}
                  <rect x="30" y="-10.5" width="4.5" height="5.5" rx="2" fill="#34D399" />
                  <rect x="30" y="5" width="4.5" height="5.5" rx="2" fill="#34D399" />
                  {/* LED Tail Lights */}
                  <rect x="-36.5" y="-10" width="3" height="5.5" rx="1" fill="#EF4444" />
                  <rect x="-36.5" y="4.5" width="3" height="5.5" rx="1" fill="#EF4444" />
                </g>
              </svg>
            </div>

            {/* 3 Synced Journey Phase Cards (Clean, Readable on BOTH Laptop & Mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {journeyPhases.map((phase, idx) => {
                const isCurrent = activePhase === idx;
                return (
                  <div
                    key={phase.step}
                    className={`rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#0C1813] border-[#00A872] shadow-[0_0_24px_rgba(0,168,114,0.16)]'
                        : 'bg-[#060A08] border-[#1C2B24] opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10.5px] font-mono font-bold px-2 py-0.5 rounded ${
                          isCurrent
                            ? 'bg-[#00A872] text-black'
                            : 'bg-[#0C1411] text-[#00A872] border border-[#1C2B24]'
                        }`}
                      >
                        {phase.step}
                      </span>
                      <span
                        className={`font-display font-bold italic text-sm sm:text-[15px] ${
                          isCurrent ? 'text-[#34D399]' : 'text-white'
                        }`}
                      >
                        {phase.title}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">{phase.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Perfectly Aligned 4 Feature Strip (No vertical offset jitter, NO text truncation!) */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#1C2B24]">
              {keyHighlights.map((pill, idx) => {
                const IconComp = pill.icon;
                return (
                  <div
                    key={pill.title}
                    ref={(el) => (featureCardsRef.current[idx] = el)}
                    className="bg-[#060B09] border border-[#1C2B24] hover:border-[#00A872]/60 rounded-2xl p-3.5 flex items-center gap-3 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#00A872]/15 border border-[#00A872]/30 flex items-center justify-center text-[#00A872] flex-shrink-0">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-white leading-tight">
                        {pill.title}
                      </p>
                      <p className="text-[11.5px] text-gray-400 leading-snug mt-0.5">
                        {pill.sub}
                      </p>
                    </div>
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
