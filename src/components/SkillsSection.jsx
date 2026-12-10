import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Gauge, ParkingSquare, TrendingUp, Compass, Navigation, MoonStar } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const skills = [
    {
      icon: Gauge,
      tag: 'Smooth Control',
      title: 'Clutch, Gears & Signal Starts',
      desc: 'Move smoothly off signals in bumper-to-bumper traffic without stalling or jerky shifts.',
    },
    {
      icon: ParkingSquare,
      tag: 'Precision',
      title: 'Tight & Reverse Parking',
      desc: 'Clear mirror markers for narrow home gates, apartment basements, and parallel city bays.',
    },
    {
      icon: TrendingUp,
      tag: 'Zero Rollback',
      title: 'Flyover & Slope Balance',
      desc: 'Hold steady on steep bridges and parking ramps with calm pedal coordination.',
    },
    {
      icon: Compass,
      tag: 'Judgement',
      title: 'Narrow Street Navigation',
      desc: 'Handle two-wheelers, sharp turns, and blind spots calmly on busy neighborhood lanes.',
    },
    {
      icon: Navigation,
      tag: 'Highway Poise',
      title: 'Lane Discipline & Overtaking',
      desc: 'Check mirrors, merge cleanly, and hold steady confidence on faster city bypasses.',
    },
    {
      icon: MoonStar,
      tag: 'All Conditions',
      title: 'Evening & Rain Confidence',
      desc: 'Stay composed after dark with safe following distance and smooth wet-road braking.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-[#050806] border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2">
              REAL-ROAD SKILLS
            </span>
            <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] text-white leading-[1.12] tracking-tight">
              What you master <span className="text-[#00A872]">on the road</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-gray-400">
              Every 1-on-1 session builds practical, everyday skills inside your own car or chosen transmission.
            </p>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="group inline-flex items-center justify-center gap-2 bg-[#0C1411] hover:bg-[#00A872] text-[#00A872] hover:text-black border border-[#00A872] font-display font-bold italic text-sm px-5 py-3 rounded-full transition-all cursor-pointer self-start md:self-auto min-h-[46px] whitespace-nowrap flex-shrink-0"
          >
            <RollText text="Focus on a specific skill" />
            <RollArrow className="w-4 h-4 text-current" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, idx) => {
            const IconComp = skill.icon;
            return (
              <div
                key={skill.title}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="group rounded-2xl bg-[#080D0B] border border-[#1C2B24] hover:border-[#00A872]/60 p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#00A872]/15 border border-[#00A872]/30 flex items-center justify-center text-[#00A872] group-hover:scale-105 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400 bg-[#0C1411] px-2.5 py-1 rounded-full border border-[#1C2B24]">
                      {skill.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold italic text-lg sm:text-[19px] text-white group-hover:text-[#00A872] transition-colors leading-snug">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
