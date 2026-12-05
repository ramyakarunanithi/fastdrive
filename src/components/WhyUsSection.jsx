import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Award, Clock, UserCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUsSection() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  // Req 7: Removed "Dual-control safety" and "Patient, certified instructors". Added "Well-experienced instructors"
  const features = [
    {
      icon: MapPin,
      title: 'Pickup and drop at your door',
      desc: 'We start and end each session at your address, so every minute you book is real driving time on your nearby streets.',
    },
    {
      icon: Award,
      title: 'Well-experienced instructors',
      desc: 'Seasoned road mentors with years of real Chennai driving experience who explain every maneuver calmly and clearly.',
    },
    {
      icon: Clock,
      title: 'Your schedule, your route',
      desc: 'Early mornings (6 AM), late evenings (8 PM), and weekends. Practise on roads near you and your everyday commute route.',
    },
    {
      icon: UserCheck,
      title: '1-on-1 personal focus',
      desc: 'Undivided individual coaching tailored strictly to your learning pace — zero group distractions or rushed classes.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemRefs.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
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
      id="why"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-black border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2.5">
            WHY FASTDRIVEEE
          </span>
          <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[48px] text-white leading-[1.12] tracking-tight">
            Why people pick{' '}
            <span className="text-[#00A872]">Fastdriveee</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {features.map((feat, idx) => {
            const IconComp = feat.icon;
            return (
              <div
                key={feat.title}
                ref={(el) => (itemRefs.current[idx] = el)}
                className="group rounded-3xl bg-[#080D0B] border border-[#1C2B24] hover:border-[#00A872]/60 p-6 sm:p-8 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#00A872]/15 border border-[#00A872]/30 flex items-center justify-center text-[#00A872] flex-shrink-0 group-hover:scale-110 transition-transform">
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-black italic text-xl sm:text-[23px] text-[#00A872] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15.5px] text-gray-300 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
