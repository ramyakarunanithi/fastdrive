import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

// c99studios.com/about exact spring physics
const c99Spring = {
  type: 'spring',
  damping: 27,
  stiffness: 121,
  mass: 0.3,
};

// 5 auto-scrolling driving training images (no area names mentioned!)
const SHOWCASE_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85',
    badge: '1-on-1 Steering Control',
    caption: 'Tailored coaching in your comfort zone until you drive solo with poise.',
  },
  {
    src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=85',
    badge: 'Calm In-Car Guidance',
    caption: 'Well-experienced instructors beside you at every turn and gear transition.',
  },
  {
    src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=85',
    badge: 'Tight Parking Mastery',
    caption: 'Master reverse bays, parallel stops, and apartment ramps effortlessly.',
  },
  {
    src: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85',
    badge: 'Highway & Lane Confidence',
    caption: 'Build real speed judgement, mirror discipline, and smooth overtaking.',
  },
  {
    src: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=85',
    badge: 'Independent Driving',
    caption: 'Step out onto busy city roads with total control and calm confidence.',
  },
];

export default function AboutSection({ onOpenEnquiry }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paraRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  // Auto-scroll through the 5 images smoothly
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  // Zero area mentions, zero language mentions, zero driving school / dual-control mentions
  const pillars = [
    {
      num: '01',
      tag: 'PERSONALIZED',
      title: 'Learn on Real Streets Around Your Home',
      summary: 'No artificial empty tracks. Build real road awareness starting right outside your doorstep.',
      detail: 'We guide you calmly through familiar residential turns before scaling up to busy junctions and flyovers.',
    },
    {
      num: '02',
      tag: 'EXPERIENCED MENTORS',
      title: 'Well-Experienced 1-on-1 Instructors',
      summary: 'Dedicated instructors with years of real city traffic expertise — focused solely on you.',
      detail: 'No crowded batches or shared car lessons. Every minute of coaching is tailored to your comfort level.',
    },
    {
      num: '03',
      tag: 'PARKING & SLOPES',
      title: 'Effortless Parking & Flyover Control',
      summary: 'Master parallel parking, tight apartment reverses, and bumper-to-bumper hill starts.',
      detail: 'Clear visual reference points so you park and maneuver confidently in malls, offices, and narrow lanes.',
    },
    {
      num: '04',
      tag: 'DOORSTEP FLEXIBILITY',
      title: 'Morning to Evening Slots (6 AM – 8 PM)',
      summary: 'Pickup and drop right at your doorstep so every minute you book is real driving time.',
      detail: 'Schedule early dawn practice before office hours or relaxed evening drives at your convenience.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        paraRefs.current,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = SHOWCASE_SLIDES[slideIndex];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-[#050806] border-b border-[#1C2B24] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top c99 Asymmetric Editorial Split */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12 pb-14 lg:pb-18 border-b border-[#1C2B24]">
          {/* Left Meta Column */}
          <div className="w-full lg:w-[34%] flex-none">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1411] border border-[#24342D] text-[#00A872] text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00A872] animate-ping" />
              <span>01 / ABOUT FASTDRIVEEE</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-gray-400 font-medium">
              <MapPin className="w-4 h-4 text-[#00A872]" />
              <span>Doorstep 1-on-1 Mentorship</span>
            </div>
          </div>

          {/* Main Content Column */}
          <div className="flex-1 max-w-3xl">
            <h2
              ref={headingRef}
              className="font-display font-black italic text-[28px] xs:text-[32px] sm:text-[40px] lg:text-[46px] text-white leading-[1.15] tracking-tight"
            >
              Skip crowded classrooms.{' '}
              <span className="text-[#00A872]">Personal driving mentorship at your doorstep.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-[17px] text-gray-300 leading-relaxed">
              <p ref={(el) => (paraRefs.current[0] = el)}>
                Fastdriveee brings well-experienced instructors straight to your doorstep — training you personally on the real streets around your home and dropping you right back at your door.
              </p>
              <p ref={(el) => (paraRefs.current[1] = el)} className="text-gray-400">
                No travel, no crowded batches, and no fixed timetables. Just you, an experienced mentor, and steady confidence on the exact roads you will actually drive on.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {['1-on-1 Dedicated Focus', 'Male & Female Mentors', 'Manual & Automatic'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0C1411] border border-[#24342D] text-xs sm:text-[13px] font-medium text-gray-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00A872]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 5-Image Auto-Scroll Showcase + Interactive Pillars Matrix */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12 pt-14 lg:pt-18">
          {/* Left Auto-Scrolling 5-Image Carousel */}
          <motion.div
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...c99Spring, delay: 0.15 }}
            className="w-full lg:w-[44%] flex-none"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#24342D] bg-[#0C1411] aspect-[4/3] lg:aspect-[0.95/1] max-h-[540px] shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.badge}
                  initial={{ opacity: 0.25, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 1.02 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover object-center brightness-90"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

              {/* Top Row: Slide Badge + 5-Image Progress Indicators */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#24342D] text-xs font-bold text-[#00A872]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{currentSlide.badge}</span>
                </div>

                <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-[#24342D]">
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

              {/* Bottom Caption Card — NO area list mentioned! */}
              <div className="absolute bottom-4 left-4 right-4 p-4 sm:p-5 rounded-2xl bg-[#0C1411]/90 backdrop-blur-md border border-[#24342D] z-10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#00A872]">
                  1-ON-1 DOORSTEP MENTORSHIP • {slideIndex + 1} / {SHOWCASE_SLIDES.length}
                </p>
                <p className="text-sm sm:text-base font-bold text-white mt-1">
                  {currentSlide.caption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right c99 Interactive Matrix */}
          <motion.div
            initial={{ opacity: 0.001, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...c99Spring, delay: 0.25 }}
            className="flex-1 w-full"
          >
            <div className="divide-y divide-[#1C2B24] border-y border-[#1C2B24]">
              {pillars.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={item.num}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group py-5 px-3 sm:px-4 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#0C1411]/80' : 'hover:bg-[#0C1411]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span className="text-xs font-mono font-bold text-[#00A872] pt-1">
                          {item.num}
                        </span>
                        <div>
                          <span className="text-[10.5px] font-bold tracking-widest uppercase text-[#00A872] block mb-1">
                            {item.tag}
                          </span>
                          <h3 className="font-display font-bold italic text-base sm:text-lg text-white group-hover:text-[#00A872] transition-colors">
                            <RollText text={item.title} />
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-gray-400 leading-relaxed">
                            {item.summary}
                          </p>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              transition={{ duration: 0.25 }}
                              className="mt-2.5 pt-2 border-t border-[#1C2B24] text-xs text-[#34D399] font-medium leading-relaxed"
                            >
                              {item.detail}
                            </motion.p>
                          )}
                        </div>
                      </div>
                      <RollArrow className="w-4 h-4 text-[#00A872] flex-shrink-0 mt-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA strip — NO language mentions! */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0C1411] border border-[#24342D] rounded-2xl p-4 sm:p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#00A872]">
                  1-ON-1 PERSONALISED TRAINING
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Manual &amp; Automatic • 6:00 AM – 8:00 PM Daily
                </p>
              </div>
              <button
                onClick={onOpenEnquiry}
                className="group inline-flex items-center justify-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-xs sm:text-sm px-5 py-3 rounded-full transition-colors cursor-pointer"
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
