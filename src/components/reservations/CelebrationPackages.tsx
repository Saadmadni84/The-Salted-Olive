import { useRef } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

const GOLD = '#D4AF37';
const DESC_COLOR = '#94A3B8';
const SECTION_BG = '#0F172A';

const packages = [
  {
    id: 'anniversary',
    emoji: '💑',
    name: "L'Amore Package",
    occasion: 'Anniversary Special',
    price: '₹12,000 for two',
    badge: null,
    badgeColor: '',
    includes: [
      'Candlelit private table',
      'Champagne on arrival',
      '4-course set menu',
      'Rose petal decoration',
      'Dessert with message',
      'Complimentary photo',
    ],
    accentColor: '#9D174D',
  },
  {
    id: 'birthday',
    emoji: '🎂',
    name: 'Festivo Package',
    occasion: 'Birthday Celebration',
    price: '₹8,500 for two',
    badge: null,
    badgeColor: '',
    includes: [
      'Birthday cake (customized)',
      'Balloon & decoration',
      'Welcome mocktail for all',
      'Dedicated server',
      'Complimentary dessert platter',
      'Birthday song arrangement',
    ],
    accentColor: '#B45309',
  },
  {
    id: 'proposal',
    emoji: '💍',
    name: 'Il Momento Package',
    occasion: 'Proposal Experience',
    price: '₹18,000 for two',
    badge: 'EXCLUSIVE',
    badgeColor: '#7C3AED',
    includes: [
      'Private corner table',
      'Rose bouquet arrangement',
      'Champagne & strawberries',
      'Hidden ring presentation',
      'Photographer arrangement',
      '5-course romantic menu',
    ],
    accentColor: GOLD,
  },
  {
    id: 'business',
    emoji: '💼',
    name: 'Executive Package',
    occasion: 'Business Dining',
    price: '₹5,500 per person',
    badge: null,
    badgeColor: '',
    includes: [
      'Private room (up to 10 pax)',
      'Pre-set business lunch menu',
      'AV & presentation setup',
      'Dedicated account manager',
      'Invoice & GST billing',
      'Valet for all guests',
    ],
    accentColor: '#0F766E',
  },
];

export default function CelebrationPackages() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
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
              Special Occasions
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                color: GOLD,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
              }}
            >
              Celebrate With Us
            </h2>
            <p
              className="mt-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: 'rgba(255,255,255,0.55)',
                fontSize: '1.05rem',
                fontStyle: 'italic',
              }}
            >
              Curated packages for every occasion
            </p>
          </div>

          {/* Scroll controls */}
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {packages.map((pkg, i) => {
            const isProposal = pkg.id === 'proposal';
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                className="flex-shrink-0 rounded-2xl p-6 flex flex-col relative"
                style={{
                  width: '300px',
                  scrollSnapAlign: 'start',
                  background: isProposal
                    ? `linear-gradient(145deg, #1a1200 0%, #1E293B 60%, #0F172A 100%)`
                    : '#1E293B',
                  border: `1.5px solid ${isProposal ? GOLD : GOLD + '33'}`,
                  boxShadow: isProposal ? `0 0 40px ${GOLD}22, 0 16px 40px rgba(0,0,0,0.5)` : '0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                {/* Gold shimmer on proposal */}
                {isProposal && (
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 50% 0%, ${GOLD}0F 0%, transparent 60%)` }}
                  />
                )}

                {pkg.badge && (
                  <span
                    className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: pkg.badgeColor, color: '#fff', letterSpacing: '0.05em' }}
                  >
                    {pkg.badge}
                  </span>
                )}

                <div className="text-3xl mb-3">{pkg.emoji}</div>

                <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: pkg.accentColor, letterSpacing: '0.15em' }}>
                  {pkg.occasion}
                </p>
                <h3
                  className="font-bold mb-4"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#F8FAFC',
                    fontSize: '1.2rem',
                  }}
                >
                  {pkg.name}
                </h3>

                <ul className="flex flex-col gap-2 flex-1 mb-5">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: DESC_COLOR }}>
                      <Check size={13} style={{ color: pkg.accentColor, flexShrink: 0, marginTop: '2px' }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div style={{ borderTop: `1px solid ${GOLD}22` }} className="pt-4">
                  <p className="font-bold text-xl mb-3" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
                    {pkg.price}
                  </p>
                  <button
                    className="w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                    style={{
                      background: isProposal ? GOLD : 'transparent',
                      color: isProposal ? '#0F172A' : GOLD,
                      border: `1px solid ${GOLD}`,
                      fontFamily: "'Playfair Display', serif",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = GOLD;
                      (e.currentTarget as HTMLButtonElement).style.color = '#0F172A';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = isProposal ? GOLD : 'transparent';
                      (e.currentTarget as HTMLButtonElement).style.color = isProposal ? '#0F172A' : GOLD;
                    }}
                  >
                    Book This Package
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
