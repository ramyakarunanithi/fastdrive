import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

const c99Spring = {
  type: 'spring',
  damping: 27,
  stiffness: 121,
  mass: 0.3,
};

const SHOWCASE_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85',
    badge: '1-on-1 Steering Control',
  },
  {
    src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=85',
    badge: 'Calm In-Car Guidance',
  },
  {
    src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=85',
    badge: 'Parking Mastery',
  },
  {
    src: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85',
    badge: 'Highway Confidence',
  },
  {
    src: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85',
    badge: 'Solo Driving',
  },
];

export default function AboutSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Concise, executive pillars (no bloated text walls)
  const pillars = [
    {
      num: '01',
      title: 'Real Streets Around Your Home',
      summary: 'Learn directly on the everyday roads you will actually drive on.',
    },
    {
      num: '02',
      title: 'Well-Experienced 1-on-1 Mentors',
      summary: 'Calm, seasoned instructors dedicated strictly to your pace.',
    },
    {
      num: '03',
      title: 'Parking & Slope Mastery',
      summary: 'Reverse bays, parallel spots, and flyover balance without fear.',
    },
    {
      num: '04',
      title: 'Flexible Doorstep Timings',
      summary: 'Pickup and drop at your door from 6:00 AM to 8:00 PM daily.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = SHOWCASE_SLIDES[slideIndex];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-[#050806] border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Concise Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-[#00A872] block mb-2.5">
            ABOUT FASTDRIVEEE
          </span>
          <h2
            ref={headingRef}
            className="font-display font-black italic text-[28px] xs:text-[32px] sm:text-[40px] lg:text-[44px] text-white leading-[1.14] tracking-tight"
          >
            Skip crowded classrooms.{' '}
            <span className="text-[#00A872]">Personal mentorship at your door.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-gray-300 leading-relaxed max-w-2xl">
            Well-experienced instructors come right to your doorstep — no crowded batches, no fixed timetables, just focused 1-on-1 driving on real Chennai roads.
          </p>
        </div>

        {/* Clean 2-Column Layout: Auto-Scrolling 5-Image Showcase + Minimalist Matrix */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Auto-Scrolling 5-Image Carousel (Clean photo, minimal top badge & dots) */}
          <motion.div
            initial={{ opacity: 0.001, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...c99Spring, delay: 0.1 }}
            className="w-full lg:w-[46%] flex-none"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#24342D] bg-[#0C1411] aspect-[4/3] max-h-[420px] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.badge}
                  initial={{ opacity: 0.25, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 1.02 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover object-center brightness-95"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#24342D] text-xs font-bold text-[#00A872]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{currentSlide.badge}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#24342D]">
                  {SHOWCASE_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        slideIndex === idx ? 'w-5 bg-[#00A872]' : 'w-1.5 bg-gray-500 hover:bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Concise Pillars Matrix */}
          <motion.div
            initial={{ opacity: 0.001, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...c99Spring, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="divide-y divide-[#1C2B24] border-y border-[#1C2B24]">
              {pillars.map((item) => (
                <div
                  key={item.num}
                  onClick={onOpenEnquiry}
                  className="group py-4 sm:py-5 px-2 hover:bg-[#0C1411]/50 transition-colors cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="text-xs font-mono font-bold text-[#00A872] pt-1">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display font-bold italic text-base sm:text-lg text-white group-hover:text-[#00A872] transition-colors">
                        <RollText text={item.title} />
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-gray-400">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <RollArrow className="w-4 h-4 text-[#00A872] flex-shrink-0" />
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-start">
              <button
                onClick={onOpenEnquiry}
                className="group inline-flex items-center justify-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <RollText text="Book Your Slot" />
                <RollArrow className="w-4 h-4 text-black" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
