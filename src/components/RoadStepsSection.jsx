import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RoadStepsSection() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const carDotRef = useRef(null);
  const [activeStep, setActiveStep] = useState(1);

  // Clean 1-2-3 single-spotlight layout matching the minimalist original style
  const steps = [
    {
      num: 1,
      title: 'Book your doorstep slot',
      desc: 'Pick a morning or evening time, share your pickup spot, and choose manual or automatic.',
    },
    {
      num: 2,
      title: 'Mentor arrives at your gate',
      desc: 'A well-experienced road coach reaches your home on time — zero commute, zero waiting.',
    },
    {
      num: 3,
      title: 'Drive confidently anywhere',
      desc: 'Progress smoothly from quiet streets near home into real city traffic, tight parking, and slopes.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current.querySelector('.road-header'),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      if (progressLineRef.current && carDotRef.current) {
        const pathLen = progressLineRef.current.getTotalLength();
        gsap.set(progressLineRef.current, {
          strokeDasharray: pathLen,
          strokeDashoffset: pathLen,
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(progressLineRef.current, {
              strokeDashoffset: pathLen * (1 - p),
            });

            const point = progressLineRef.current.getPointAtLength(pathLen * p);
            const nextPoint = progressLineRef.current.getPointAtLength(
              Math.min(pathLen, pathLen * p + 2)
            );
            const angle =
              (Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180) / Math.PI;

            gsap.set(carDotRef.current, {
              attr: {
                transform: `translate(${point.x}, ${point.y}) rotate(${angle})`,
              },
            });

            if (p < 0.34) setActiveStep(1);
            else if (p < 0.68) setActiveStep(2);
            else setActiveStep(3);
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStep = steps.find((s) => s.num === activeStep) || steps[0];

  return (
    <section
      id="road"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-black border-b border-[#1C2B24] scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="road-header max-w-2xl mb-7 sm:mb-9">
          <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[46px] text-white leading-[1.12] tracking-tight">
            From day one to solo confidence,{' '}
            <span className="text-[#00A872]">one road.</span>
          </h2>
        </div>

        {/* Minimal 1 - 2 - 3 Selector */}
        <div className="flex items-center gap-3 mb-6">
          {steps.map((s, idx) => {
            const isActive = activeStep === s.num;
            return (
              <React.Fragment key={s.num}>
                <button
                  type="button"
                  onClick={() => setActiveStep(s.num)}
                  className={`w-10 h-10 rounded-full font-display font-black italic text-sm flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#00A872] text-black scale-110 shadow-[0_0_20px_rgba(0,168,114,0.45)]'
                      : 'bg-[#0C1411] text-gray-300 border border-[#24342D] hover:border-[#00A872]'
                  }`}
                >
                  {s.num}
                </button>
                {idx < steps.length - 1 && (
                  <div className="h-[2px] w-8 sm:w-12 bg-[#1C2B24] rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-[#00A872] transition-all duration-500 ${
                        activeStep > s.num ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Single Active Step Spotlight (Clean & Concise, NO 3 giant stacked cards!) */}
        <div className="min-h-[105px] max-w-xl mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="font-display font-black italic text-2xl sm:text-[28px] text-[#00A872] leading-snug">
                {currentStep.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
                {currentStep.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scroll-Scrubbed Curved Road with LARGE Clear Car on Mobile & Laptop */}
        <div className="relative w-full pt-2 pb-2">
          <svg
            viewBox="0 0 520 135"
            className="w-full h-36 xs:h-40 sm:h-44 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="roadStepBeam" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Outer road border */}
            <path
              d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
              fill="none"
              stroke="#24342D"
              strokeWidth="62"
              strokeLinecap="round"
            />
            {/* Inner asphalt */}
            <path
              d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
              fill="none"
              stroke="#0C1411"
              strokeWidth="54"
              strokeLinecap="round"
            />
            {/* Center dashed white stripes */}
            <path
              d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
              fill="none"
              stroke="#374151"
              strokeWidth="2.5"
              strokeDasharray="10 10"
            />
            {/* Green scroll progress stroke */}
            <path
              ref={progressLineRef}
              d="M 38 92 C 130 25, 210 118, 275 68 C 340 18, 415 102, 482 48"
              fill="none"
              stroke="#00A872"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Large Sculpted Car — clearly visible on Mobile & Laptop */}
            <g ref={carDotRef} transform="translate(38, 92)">
              <g transform="scale(1.18)">
                <polygon points="30,-8 88,-24 88,24 30,8" fill="url(#roadStepBeam)" />
                <rect x="-30" y="-13" width="64" height="29" rx="10" fill="#000000" opacity="0.6" />
                <rect x="6" y="-18" width="5.5" height="3.8" rx="1.2" fill="#E2E8F0" />
                <rect x="6" y="14.2" width="5.5" height="3.8" rx="1.2" fill="#E2E8F0" />
                <path
                  d="M -28 -13.5 L 17 -13.5 C 26 -13.5, 32 -8.5, 32 0 C 32 8.5, 26 13.5, 17 13.5 L -28 13.5 C -32 13.5, -34 9.5, -34 0 C -34 -9.5, -32 -13.5, -28 -13.5 Z"
                  fill="#FFFFFF"
                  stroke="#00A872"
                  strokeWidth="2.2"
                />
                <path
                  d="M -19 -9.5 L 7 -9.5 C 13 -9.5, 16 -5.5, 16 0 C 16 5.5, 13 9.5, 7 9.5 L -19 9.5 C -22 9.5, -23 6.5, -23 0 C -23 -6.5, -22 -9.5, -19 -9.5 Z"
                  fill="#0C1411"
                />
                <path
                  d="M 4 -8 C 10 -8, 13.5 -4.5, 13.5 0 C 13.5 4.5, 10 8, 4 8 L 8 0 Z"
                  fill="#00A872"
                  opacity="0.88"
                />
                <rect x="28" y="-9.5" width="4" height="5" rx="1.8" fill="#34D399" />
                <rect x="28" y="4.5" width="4" height="5" rx="1.8" fill="#34D399" />
                <rect x="-34.5" y="-9" width="2.8" height="5" rx="1" fill="#EF4444" />
                <rect x="-34.5" y="4" width="2.8" height="5" rx="1" fill="#EF4444" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
