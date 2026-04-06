import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const DESC_COLOR = '#94A3B8';
const SECTION_BG = '#080E1A';

const rooms = [
  {
    name: 'The Olive Chamber',
    image: '/airo-assets/images/pages/reservations/olive-chamber',
    capacity: '10–16 guests',
    price: 'From ₹35,000',
    features: [
      'Private bar setup',
      'Custom menu curation',
      'AV system & screen',
      'Personal butler service',
    ],
    tag: 'Intimate',
    tagColor: '#7C3AED',
  },
  {
    name: 'The Vineyard Suite',
    image: '/airo-assets/images/pages/reservations/vineyard-suite',
    capacity: '20–30 guests',
    price: 'From ₹65,000',
    features: [
      'Wine wall display',
      'Sommelier on call',
      'Custom decor arrangement',
      'Live music option',
    ],
    tag: 'Signature',
    tagColor: '#B45309',
  },
  {
    name: 'The Grand Terrace',
    image: '/airo-assets/images/pages/reservations/grand-terrace',
    capacity: '30–80 guests',
    price: 'From ₹1,50,000',
    features: [
      'Open air Delhi skyline view',
      'Live cooking station',
      'DJ & entertainment setup',
      'Fully customizable decor',
    ],
    tag: 'Grand',
    tagColor: '#0F766E',
  },
];

export default function PrivateDiningShowcase() {
  return (
    <section style={{ background: SECTION_BG }} className="py-20">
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
            Exclusive Spaces
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
            }}
          >
            Private Dining &amp; Events
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.6)',
              fontSize: '1.1rem',
              fontStyle: 'italic',
            }}
          >
            Create memories in spaces designed for exclusivity
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: GOLD }} />
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' as const }}
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: CARD_BG,
                border: `1px solid ${GOLD}33`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              whileHover={{ y: -6, boxShadow: `0 0 30px ${GOLD}22, 0 20px 40px rgba(0,0,0,0.4)` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: '220px' }}>
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.8) saturate(1.1)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(30,41,59,0.95) 100%)' }}
                />
                {/* Tag */}
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: `${room.tagColor}22`, color: room.tagColor, border: `1px solid ${room.tagColor}55` }}
                >
                  {room.tag}
                </span>
                {/* Capacity badge */}
                <span
                  className="absolute bottom-4 right-4 text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(15,23,42,0.85)', color: GOLD, border: `1px solid ${GOLD}44` }}
                >
                  👥 {room.capacity}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="font-bold mb-3"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#F8FAFC',
                    fontSize: '1.25rem',
                  }}
                >
                  {room.name}
                </h3>

                <ul className="flex flex-col gap-2 mb-5 flex-1">
                  {room.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: DESC_COLOR }}>
                      <Check size={14} style={{ color: GOLD, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: `1px solid ${GOLD}22` }}>
                  <span className="font-bold text-lg" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
                    {room.price}
                  </span>
                  <button
                    className="px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
                    style={{ border: `1px solid ${GOLD}`, color: GOLD, background: 'transparent', fontFamily: "'Playfair Display', serif" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = GOLD;
                      (e.currentTarget as HTMLButtonElement).style.color = '#0F172A';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                      (e.currentTarget as HTMLButtonElement).style.color = GOLD;
                    }}
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
