import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { Star, MapPin, Quote, Plus, X, CheckCircle2, Sparkles } from 'lucide-react';
import RollText from './RollText';
import RollArrow from './RollArrow';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: 'Priya S.',
    area: 'Tambaram',
    carType: 'Manual',
    rating: 5,
    quote:
      'I was terrified of clutch control and Chennai traffic honking. After just four doorstep sessions on my own street with my instructor, I started driving to office solo!',
  },
  {
    id: 2,
    name: 'Arun K.',
    area: 'Velachery',
    carType: 'Automatic',
    rating: 5,
    quote:
      'My instructor reached before 6:30 AM every single day at my gate. Zero travel wasted, and I mastered Velachery bypass and basement parking smoothly.',
  },
  {
    id: 3,
    name: 'Meena R.',
    area: 'Medavakkam',
    carType: 'Own Car',
    rating: 5,
    quote:
      'My car sat parked for 5 months because I lacked road confidence. Calm 1-on-1 mentoring helped me conquer OMR traffic, tight reverse parking, and flyover slopes.',
  },
  {
    id: 4,
    name: 'Karthik V.',
    area: 'Chromepet',
    carType: 'Manual',
    rating: 5,
    quote:
      'Zero shouting, pure patience. Every mistake became a clear lesson. Half-clutch slope balance and lane overtaking finally clicked in real GST Road traffic.',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('fastdriveee_reviews_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [carType, setCarType] = useState('Manual');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [quote, setQuote] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  // Req 9: Dedicated GSAP ScrollTrigger animations for "What students say"
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 50, scale: 0.94, rotateX: -8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reviews.length]);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !area.trim() || !quote.trim()) return;

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      area: area.trim(),
      carType,
      rating,
      quote: quote.trim(),
      isNew: true,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    try {
      localStorage.setItem('fastdriveee_reviews_v1', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00A872', '#10B981', '#34D399', '#FFFFFF'],
      });
    } catch {
      // ignore confetti errors
    }

    setName('');
    setArea('');
    setCarType('Manual');
    setRating(5);
    setQuote('');
    setJustSubmitted(true);
    setTimeout(() => {
      setJustSubmitted(false);
      setIsFormOpen(false);
    }, 1800);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-16 sm:py-22 lg:py-28 bg-[#050806] border-b border-[#1C2B24] scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Add Review Toggle Button */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#00A872] mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>REAL STORIES • CHENNAI LEARNERS</span>
            </span>
            <h2 className="font-display font-black italic text-[28px] xs:text-[34px] sm:text-[42px] lg:text-[48px] text-white leading-[1.12] tracking-tight">
              What students <span className="text-[#00A872]">say</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-400">
              Verified feedback from learners who went from nervous first-timers to confident solo drivers across Chennai.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsFormOpen((prev) => !prev)}
            className="group inline-flex items-center justify-center gap-2 bg-[#0C1411] hover:bg-[#00A872] text-[#00A872] hover:text-black border border-[#00A872] font-display font-bold italic text-sm px-5 py-3 rounded-full transition-all cursor-pointer self-start md:self-auto min-h-[46px]"
          >
            {isFormOpen ? (
              <>
                <X className="w-4 h-4" />
                <span>Close Review Form</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <RollText text="Add Your Review" />
                <RollArrow className="w-4 h-4 text-current" />
              </>
            )}
          </motion.button>
        </div>

        {/* Interactive Add Review Form Drawer (Req 6) */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -12 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="overflow-hidden mb-10"
            >
              <div className="rounded-3xl bg-[#0C1411] border-2 border-[#00A872]/60 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,168,114,0.12)] max-w-2xl">
                {!justSubmitted ? (
                  <form onSubmit={handleAddReview} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-black italic text-lg sm:text-xl text-white">
                        Share Your Driving Experience
                      </h3>
                      {/* Star Picker */}
                      <div className="flex items-center gap-1" aria-label="Select rating">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onMouseEnter={() => setHoverRating(starVal)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(starVal)}
                            className="p-0.5 transition-transform hover:scale-125 cursor-pointer"
                            aria-label={`${starVal} stars`}
                          >
                            <Star
                              className={`w-5 h-5 ${
                                (hoverRating || rating) >= starVal
                                  ? 'fill-[#F5B301] text-[#F5B301]'
                                  : 'text-gray-600'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Suresh M."
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Area in Chennai *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Velachery"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                          Car Type
                        </label>
                        <select
                          value={carType}
                          onChange={(e) => setCarType(e.target.value)}
                          className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                        >
                          <option value="Manual">Manual</option>
                          <option value="Automatic">Automatic</option>
                          <option value="Own Car">Own Car</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                        Your Review *
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Tell future learners how your sessions went..."
                        value={quote}
                        onChange={(e) => setQuote(e.target.value)}
                        className="w-full bg-black border border-[#24342D] focus:border-[#00A872] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#00A872] hover:bg-[#009464] text-black font-display font-bold italic text-sm px-6 py-3 rounded-full shadow-[0_0_20px_rgba(0,168,114,0.3)] cursor-pointer transition-all"
                      >
                        <span>Post My Review</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="w-10 h-10 text-[#00A872] mx-auto mb-2" />
                    <h4 className="font-display font-bold italic text-lg text-white">
                      Thank you! Your review is live.
                    </h4>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid with GSAP ScrollTrigger cards */}
        <div className="perspective-1000 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {reviews.map((rev, idx) => (
            <motion.article
              key={rev.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="group relative rounded-2xl bg-[#080D0B] border border-[#1C2B24] border-l-4 border-l-[#00A872] hover:border-[#00A872]/80 p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-lg"
            >
              <Quote className="absolute bottom-16 right-5 w-7 h-7 text-[#1C2B24] group-hover:text-[#00A872]/25 transition-colors pointer-events-none" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F5B301] text-[#F5B301]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0C1411] border border-[#24342D] text-[#00A872]">
                    {rev.carType}
                  </span>
                </div>

                <p className="text-[14.5px] sm:text-[15.5px] text-gray-200 leading-relaxed italic">
                  “{rev.quote}”
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1C2B24] flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold italic text-[15px] text-white">
                    {rev.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#00A872]" />
                    <span>{rev.area}, Chennai</span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-gray-400 bg-[#0C1411] px-2.5 py-1 rounded-md border border-[#1C2B24]">
                  Verified Learner
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
