import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MarqueeStrip() {
  const stripRef = useRef(null);

  // Req 3: Removed "Dual-control cars" & "Mock test practice"; Replaced "Certified instructors" with "Well experienced instructors"
  const items = [
    'Doorstep pickup',
    'Well experienced instructors',
    'Manual and automatic',
    '1-on-1 personal focus',
    'Real Chennai roads',
    'Flexible timings',
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stripRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, stripRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={stripRef}
      className="w-full bg-[#060A08] border-y border-[#1C2B24] py-4 sm:py-5 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="animate-fd-marquee flex items-center">
        {[...items, ...items, ...items].map((label, idx) => (
          <div key={idx} className="inline-flex items-center flex-shrink-0">
            <span className="font-display font-bold italic text-[14px] sm:text-[17px] tracking-wide text-gray-200 px-4 sm:px-6">
              {label}
            </span>
            <span className="w-2 h-2 rounded-sm bg-[#00A872] rotate-45 inline-block" />
          </div>
        ))}
      </div>
    </div>
  );
}
