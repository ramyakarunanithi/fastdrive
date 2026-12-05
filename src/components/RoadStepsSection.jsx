import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RoadStepsSection() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const carDotRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(1);

  // Req 5: Removed "From booking to licence", removed dual-control, reduced to 3 clean steps!
  const steps = [
    {
      num: 1,
      title: 'Book a slot',
      desc: 'Pick a day and time that fits your schedule, share your Chennai pickup area, and tell us if you drive manual or automatic.',
    },
    {
      num: 2,
      title: 'Instructor reaches your door',
      desc: 'Your well-experienced instructor arrives right at your doorstep on time. Zero travel time, zero waiting around.',
    },
    {
      num: 3,
      title: 'Drive confidently on real roads',
      desc: 'Start calmly on quiet streets around your home, then master city traffic, busy junctions, tight parking, and slopes.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance reveal on scroll
      gsap.fromTo(
        cardRefs.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Scroll-scrubbed progress road & moving car indicator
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
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(progressLineRef.current, {
              strokeDashoffset: pathLen * (1 - p),
            });

            // Position the car SVG along the curved road path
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

  return (
    <section
      id="road"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-black border-b border-[#1C2B24] scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading — Req 5 relevant copy */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2.5">
            HOW IT WORKS • 3 SIMPLE STEPS
          </span>
          <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[48px] text-white leading-[1.12] tracking-tight">
            From day one to solo confidence,{' '}
            <span className="text-[#00A872]">one road.</span>
          </h2>
        </div>

        {/* 3 Step Badges */}
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          {steps.map((s, idx) => {
            const isActive = activeStep === s.num;
            return (
              <React.Fragment key={s.num}>
                <button
                  type="button"
                  onClick={() => setActiveStep(s.num)}
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full font-display font-black italic text-sm sm:text-base flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#00A872] text-black scale-110 shadow-[0_0_20px_rgba(0,168,114,0.45)]'
                      : 'bg-[#0C1411] text-gray-300 border border-[#24342D] hover:border-[#00A872]'
                  }`}
                >
                  {s.num}
                </button>
                {idx < steps.length - 1 && (
                  <div className="h-[2px] w-10 sm:w-16 bg-[#1C2B24] rounded-full overflow-hidden">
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

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-14">
          {steps.map((step, idx) => {
            const isActive = activeStep === step.num;
            return (
              <div
                key={step.num}
                ref={(el) => (cardRefs.current[idx] = el)}
                onClick={() => setActiveStep(step.num)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#0C1411] border-[#00A872] shadow-[0_16px_40px_rgba(0,168,114,0.14)]'
                    : 'bg-[#070B09] border-[#1C2B24] hover:border-[#24342D]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                      isActive ? 'bg-[#00A872] text-black' : 'bg-[#0C1411] text-[#00A872] border border-[#1C2B24]'
                    }`}
                  >
                    STEP 0{step.num}
                  </span>
                </div>
                <h3 className="font-display font-black italic text-xl sm:text-2xl text-[#00A872] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-gray-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scroll-Scrubbed Curved Road Graphic */}
        <div className="relative w-full pt-2 pb-4">
          <svg
            viewBox="0 0 680 145"
            className="w-full h-32 xs:h-36 sm:h-40 md:h-44 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="roadStepBeam" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#34D399" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#00A872" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Outer road border */}
            <path
              d="M 38 95 C 165 25, 270 125, 365 72 C 460 18, 550 108, 642 52"
              fill="none"
              stroke="#24342D"
              strokeWidth="56"
              strokeLinecap="round"
            />
            {/* Inner asphalt */}
            <path
              d="M 38 95 C 165 25, 270 125, 365 72 C 460 18, 550 108, 642 52"
              fill="none"
              stroke="#0C1411"
              strokeWidth="48"
              strokeLinecap="round"
            />
            {/* Center dashed white stripes */}
            <path
              d="M 38 95 C 165 25, 270 125, 365 72 C 460 18, 550 108, 642 52"
              fill="none"
              stroke="#374151"
              strokeWidth="2.5"
              strokeDasharray="11 11"
            />
            {/* Green scroll progress stroke */}
            <path
              ref={progressLineRef}
              d="M 38 95 C 165 25, 270 125, 365 72 C 460 18, 550 108, 642 52"
              fill="none"
              stroke="#00A872"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Bold Sculpted Top-Down Car — matches Hero proportions */}
            <g ref={carDotRef} transform="translate(38, 95)">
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
                opacity="0.85"
              />
              <rect x="28" y="-9.5" width="4" height="5" rx="1.8" fill="#34D399" />
              <rect x="28" y="4.5" width="4" height="5" rx="1.8" fill="#34D399" />
              <rect x="-34.5" y="-9" width="2.8" height="5" rx="1" fill="#EF4444" />
              <rect x="-34.5" y="4" width="2.8" height="5" rx="1" fill="#EF4444" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
