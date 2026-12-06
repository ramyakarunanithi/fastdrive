import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUsSection() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  // Minimalist high-impact copy — concise & professional
  const features = [
    {
      title: 'Pickup and drop at your door',
      desc: 'Every session starts and ends at your home, so every minute is real driving time.',
    },
    {
      title: 'Well-experienced instructors',
      desc: 'Seasoned Chennai road mentors who teach calmly and clearly at your pace.',
    },
    {
      title: 'Your schedule, your route',
      desc: 'Early mornings (6 AM), evenings (8 PM), and weekends on roads you daily drive.',
    },
    {
      title: '1-on-1 personal focus',
      desc: 'Undivided individual coaching with zero group batches or rushed lessons.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemRefs.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-black border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10 sm:mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2">
            WHY FASTDRIVEEE
          </span>
          <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] text-white leading-[1.12] tracking-tight">
            Why people pick <span className="text-[#00A872]">Fastdriveee</span>
          </h2>
        </div>

        <div className="divide-y divide-[#1C2B24] border-y border-[#1C2B24] max-w-3xl">
          {features.map((feat, idx) => (
            <div
              key={feat.title}
              ref={(el) => (itemRefs.current[idx] = el)}
              className="py-6 sm:py-7"
            >
              <h3 className="font-display font-black italic text-xl sm:text-2xl text-[#00A872] leading-snug">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
