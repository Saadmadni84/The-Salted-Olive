import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const MUTED = '#94A3B8';
const SECTION_BG = '#0F172A';

const awards = [
  {
    icon: '🏆',
    name: 'Best Fine Dining Restaurant',
    by: 'Times Food Awards',
    year: '2023',
  },
  {
    icon: '⭐',
    name: "Delhi's Restaurant of the Year",
    by: 'Condé Nast Traveller India',
    year: '2022 & 2023',
  },
  {
    icon: '🍽️',
    name: 'Best Italian Restaurant — India',
    by: 'EazyDiner Prime Awards',
    year: '2023',
  },
  {
    icon: '👨‍🍳',
    name: 'Best Chef — Innovation',
    by: 'India Food Forum',
    year: '2023',
    note: 'Chef Ananya Kapoor',
  },
  {
    icon: '🥂',
    name: 'Best Wine List — Delhi',
    by: 'Wine & Spirits Magazine',
    year: '2022',
  },
  {
    icon: '✨',
    name: 'Top 10 Restaurants — India',
    by: 'Forbes India',
    year: '2023',
  },
];

export default function AwardsRow() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  return (
    <section style={{ background: SECTION_BG }} className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: GOLD, letterSpacing: '0.25em' }}>
              Recognition
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                color: GOLD,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
              }}
            >
              Awards &amp; Recognition
            </h2>
            <p
              className="mt-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: 'rgba(255,255,255,0.5)',
                fontSize: '1.05rem',
                fontStyle: 'italic',
              }}
            >
              Honored by the industry's most prestigious institutions
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            {(['left', 'right'] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
              >
                {dir === 'left' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Scrollable awards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-3"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
        >
          {awards.map((award, i) => (
            <motion.div
              key={award.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' as const }}
              className="flex-shrink-0 rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden"
              style={{
                width: '220px',
                scrollSnapAlign: 'start',
                background: CARD_BG,
                border: `1px solid ${GOLD}44`,
              }}
              whileHover={{ y: -4, boxShadow: `0 0 24px ${GOLD}22, 0 12px 32px rgba(0,0,0,0.4)` }}
            >
              {/* Shimmer overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${GOLD}08 0%, transparent 60%)` }}
              />

              <span className="text-3xl mb-3">{award.icon}</span>

              <p
                className="font-bold mb-2 leading-snug"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#F8FAFC',
                  fontSize: '0.95rem',
                }}
              >
                {award.name}
              </p>

              {award.note && (
                <p className="text-xs mb-1" style={{ color: GOLD + 'BB', fontStyle: 'italic' }}>
                  {award.note}
                </p>
              )}

              <p className="text-xs mb-3" style={{ color: MUTED }}>
                {award.by}
              </p>

              <span
                className="text-xs font-bold px-3 py-1 rounded-full mt-auto"
                style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}44` }}
              >
                {award.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
