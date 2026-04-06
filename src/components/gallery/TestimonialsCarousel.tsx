import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const GOLD = '#D4AF37';
const PURPLE = '#7C3AED';
const CARD_BG = '#1E293B';
const MUTED = '#94A3B8';

interface Testimonial {
  id: number;
  stars: number;
  text: string;
  name: string;
  occasion: string;
  occasionEmoji: string;
  date: string;
  source: string;
  sourceColor: string;
  verified?: boolean;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    text: 'The moment we walked in, we knew this was going to be special. The Truffle Risotto was otherworldly — creamy, earthy, and finished with the most aromatic truffle oil. The service was flawless. Our anniversary dinner here was the best meal we\'ve had in Delhi.',
    name: 'Arjun & Meera Sharma',
    occasion: 'Anniversary Dinner',
    occasionEmoji: '💑',
    date: 'November 2023',
    source: 'Google Review',
    sourceColor: '#4285F4',
    initials: 'AS',
  },
  {
    id: 2,
    stars: 5,
    text: 'I\'ve eaten at Italian restaurants across Rome, Milan, and Florence. The Salted Olive in Delhi? It holds its own against any of them. The Butter Chicken Lasagna is genius — I\'ve had nothing like it anywhere in the world. Bravo Chef Marco!',
    name: 'James Richardson',
    occasion: 'Business Trip to Delhi',
    occasionEmoji: '💼',
    date: 'January 2024',
    source: 'TripAdvisor',
    sourceColor: '#34E0A1',
    initials: 'JR',
  },
  {
    id: 3,
    stars: 5,
    text: 'Hosted my daughter\'s 18th birthday at The Vineyard Suite. The private dining team went above and beyond — custom decorations, a show-stopping cake, and a menu that had 30 guests speechless. Priya and the team made it the most magical evening. We are customers for life.',
    name: 'Sunita & Rajesh Malhotra',
    occasion: 'Birthday Celebration',
    occasionEmoji: '🎂',
    date: 'December 2023',
    source: 'Zomato',
    sourceColor: '#E23744',
    initials: 'SM',
  },
  {
    id: 4,
    stars: 5,
    text: 'Proposed to my girlfriend here using the Il Momento package. They arranged everything perfectly — the rose petals, the hidden ring in the dessert, even a photographer I didn\'t know about! She said yes, and we both cried over the best tiramisu in India.',
    name: 'Kabir Singhania',
    occasion: 'Marriage Proposal',
    occasionEmoji: '💍',
    date: 'February 2024',
    source: 'Google Review',
    sourceColor: '#4285F4',
    initials: 'KS',
  },
  {
    id: 5,
    stars: 5,
    text: 'As a food blogger who has reviewed over 500 restaurants, I can say with certainty — The Salted Olive is in a league of its own. The Chef\'s Tasting Menu was 7 courses of pure brilliance. Each dish told a story. The wine pairing by Vikram was masterful.',
    name: 'Nisha Verma | @DelhiFoodDiaries',
    occasion: 'Food Blog Review',
    occasionEmoji: '📸',
    date: 'March 2024',
    source: 'Instagram',
    sourceColor: '#E1306C',
    verified: true,
    initials: 'NV',
  },
  {
    id: 6,
    stars: 5,
    text: 'We hosted our company\'s annual gala dinner for 60 people on The Grand Terrace. The Delhi skyline at night, the live cooking stations, the impeccable service — our CEO called it the best corporate event we\'ve ever done. Already booked for 2025.',
    name: 'Rohit Kapoor, VP — Deloitte India',
    occasion: 'Corporate Gala',
    occasionEmoji: '💼',
    date: 'October 2023',
    source: 'Google Review',
    sourceColor: '#4285F4',
    initials: 'RK',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill={GOLD} color={GOLD} />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col h-full relative overflow-hidden"
      style={{
        background: CARD_BG,
        border: `1px solid ${GOLD}44`,
        backdropFilter: 'blur(8px)',
        minHeight: '340px',
      }}
    >
      {/* Big quote mark */}
      <span
        className="absolute top-2 right-4 select-none pointer-events-none"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '5rem',
          color: `${GOLD}14`,
          lineHeight: 1,
          fontWeight: 700,
        }}
        aria-hidden="true"
      >
        "
      </span>

      {/* Stars */}
      <StarRating count={t.stars} />

      {/* Quote */}
      <p
        className="mt-4 flex-1 text-sm leading-relaxed"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: '#F8FAFC',
          fontStyle: 'italic',
          fontSize: '1rem',
          lineHeight: 1.75,
        }}
      >
        "{t.text}"
      </p>

      {/* Footer */}
      <div className="mt-5 pt-4 flex items-center gap-3" style={{ borderTop: `1px solid ${GOLD}22` }}>
        {/* Avatar */}
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
          style={{
            background: `linear-gradient(135deg, ${GOLD}33, ${GOLD}11)`,
            border: `2px solid ${GOLD}66`,
            color: GOLD,
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {t.initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p className="font-bold text-sm truncate" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
              {t.name}
            </p>
            {t.verified && (
              <span
                className="text-xs px-1.5 py-0.5 rounded-full font-bold flex-shrink-0"
                style={{ background: `${PURPLE}22`, color: PURPLE, border: `1px solid ${PURPLE}55` }}
              >
                ✓ Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span
              className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: `${PURPLE}22`, color: PURPLE, border: `1px solid ${PURPLE}44` }}
            >
              {t.occasionEmoji} {t.occasion}
            </span>
            <span className="text-xs" style={{ color: MUTED }}>{t.date}</span>
          </div>
        </div>

        {/* Source badge */}
        <span
          className="text-xs px-2 py-1 rounded-full font-bold flex-shrink-0"
          style={{
            border: `1px solid ${t.sourceColor}55`,
            color: t.sourceColor,
            background: `${t.sourceColor}11`,
          }}
        >
          {t.source}
        </span>
      </div>
    </div>
  );
}

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const perPage = 3;
  const total = testimonials.length;
  const maxIndex = total - perPage;

  const next = useCallback(() => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)), [maxIndex]);
  const prev = useCallback(() => setCurrent((c) => (c <= 0 ? maxIndex : c - 1)), [maxIndex]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, next]);

  const visible = testimonials.slice(current, current + perPage);
  // Wrap around if needed
  const displayItems = visible.length < perPage
    ? [...visible, ...testimonials.slice(0, perPage - visible.length)]
    : visible;

  return (
    <section style={{ background: '#0F172A' }} className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: GOLD, letterSpacing: '0.25em' }}>
            Testimonials
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
              fontWeight: 700,
            }}
          >
            Stories From Our Guests
          </h2>
          <p
            className="mt-3 max-w-md mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
            }}
          >
            Real experiences, real words, real memories made at The Salted Olive
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: GOLD }} />
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Desktop: 3 cards */}
          <div className="hidden lg:grid grid-cols-3 gap-5">
            <AnimatePresence mode="wait">
              {displayItems.map((t, i) => (
                <motion.div
                  key={`${t.id}-${current}-${i}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: 'easeOut' as const }}
                >
                  <TestimonialCard t={t} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile: 1 card */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: 'easeOut' as const }}
              >
                <TestimonialCard t={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: current === i ? '24px' : '8px',
                  height: '8px',
                  background: current === i ? GOLD : `${GOLD}44`,
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
