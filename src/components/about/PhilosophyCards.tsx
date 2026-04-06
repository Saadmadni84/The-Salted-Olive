import { motion } from 'motion/react';
import { Leaf, ChefHat, Sparkles } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const MUTED = '#94A3B8';
const SECTION_BG = '#0F172A';

const cards = [
  {
    icon: Leaf,
    emoji: '🌿',
    title: 'Uncompromising Ingredients',
    heading: 'Farm to Fork',
    description:
      'Every ingredient at The Salted Olive is sourced with intention. Our tomatoes come from certified farms in Nashik, our burrata flown weekly from Puglia, Italy, and our spices hand-selected from Khari Baoli market in Old Delhi.',
    tag: '100% Traceable Sourcing',
    accentColor: '#16A34A',
  },
  {
    icon: ChefHat,
    emoji: '👨‍🍳',
    title: 'Obsessive Craftsmanship',
    heading: 'The Craft',
    description:
      'Our pasta is made fresh every morning. Our broths simmer for 18 hours. Our sourdough rests for 48 hours. We believe shortcuts are the enemy of great food. Patience is our secret ingredient.',
    tag: 'Made Fresh Daily',
    accentColor: GOLD,
  },
  {
    icon: Sparkles,
    emoji: '✨',
    title: 'Beyond The Plate',
    heading: 'The Experience',
    description:
      'A meal at The Salted Olive is choreographed like a performance. From the moment you walk in — the scent of truffle in the air, the warmth of candlelight, the sound of soft jazz — every detail is intentional.',
    tag: 'Michelin-Inspired Service',
    accentColor: '#7C3AED',
  },
];

export default function PhilosophyCards() {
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
            Our Values
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            What We Stand For
          </h2>
          <p
            className="mt-3 max-w-md mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              fontSize: '1.1rem',
              fontStyle: 'italic',
            }}
          >
            Three pillars that define every experience at The Salted Olive
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: GOLD }} />
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' as const }}
                whileHover={{ y: -8, boxShadow: `0 0 40px ${GOLD}22, 0 24px 48px rgba(0,0,0,0.5)` }}
                className="rounded-2xl p-7 flex flex-col relative overflow-hidden"
                style={{
                  background: CARD_BG,
                  border: `1px solid ${GOLD}33`,
                  borderTop: `3px solid ${card.accentColor}`,
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
              >
                {/* Subtle glow top */}
                <div
                  className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
                  style={{ background: `linear-gradient(to bottom, ${card.accentColor}0A, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{
                    background: `${card.accentColor}15`,
                    border: `1px solid ${card.accentColor}44`,
                  }}
                >
                  <Icon size={26} style={{ color: card.accentColor }} strokeWidth={1.5} />
                </div>

                <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: card.accentColor, letterSpacing: '0.15em' }}>
                  {card.heading}
                </p>
                <h3
                  className="font-bold mb-4"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#F8FAFC',
                    fontSize: '1.2rem',
                  }}
                >
                  {card.title}
                </h3>

                <p
                  className="flex-1 leading-relaxed text-sm"
                  style={{ color: MUTED, lineHeight: 1.8 }}
                >
                  {card.description}
                </p>

                {/* Tag */}
                <div className="mt-6">
                  <span
                    className="inline-block text-xs font-bold px-3 py-1.5 rounded-full"
                    style={{
                      border: `1px solid ${card.accentColor}66`,
                      color: card.accentColor,
                      background: `${card.accentColor}0D`,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {card.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
