import { motion } from 'motion/react';

const GOLD = '#D4AF37';
const SECTION_BG = '#0F172A';
const MUTED = '#94A3B8';

const storyBlocks = [
  {
    label: 'THE BEGINNING',
    text: 'The Salted Olive was born from a singular obsession — to bring the authentic soul of Italian cuisine to the vibrant heart of Delhi, without losing what makes India extraordinary.',
  },
  {
    label: 'THE VISION',
    text: 'Founded in 2019 by Chef Marco Rossi and restaurateur Priya Mehta, The Salted Olive began as a 30-seat trattoria in Hauz Khas. Today, our flagship at DLF Emporio seats 120 guests across three distinct spaces — each telling its own story.',
  },
  {
    label: 'THE PHILOSOPHY',
    text: 'We believe the finest meal is one that surprises you. Our kitchen bridges two ancient culinary traditions — the slow, patient craft of Italian cooking and the bold, aromatic genius of Indian spices. Every dish is a conversation between two cultures.',
  },
];

export default function StorySplit() {
  return (
    <section style={{ background: SECTION_BG }} className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">

          {/* ── LEFT: Image Stack ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' as const }}
            className="lg:w-1/2 relative flex-shrink-0"
          >
            {/* Gold frame border */}
            <div
              className="absolute -inset-3 rounded-2xl pointer-events-none"
              style={{ border: `1px solid ${GOLD}33` }}
            />

            {/* Main large image */}
            <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${GOLD}44` }}>
              <img
                src="/airo-assets/images/pages/about/restaurant-interior"
                alt="The Salted Olive restaurant interior"
                className="w-full object-cover"
                style={{ height: '420px', filter: 'brightness(0.85) saturate(1.1)' }}
              />
            </div>

            {/* Overlapping smaller image */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' as const }}
              className="absolute -bottom-8 -right-6 rounded-xl overflow-hidden shadow-2xl"
              style={{
                width: '200px',
                height: '150px',
                border: `2px solid ${GOLD}`,
                boxShadow: `0 0 30px rgba(0,0,0,0.6)`,
              }}
            >
              <img
                src="/airo-assets/images/pages/about/pasta-hands"
                alt="Fresh pasta being made"
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.9) saturate(1.15)' }}
              />
            </motion.div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' as const }}
              className="absolute -top-5 -left-4 rounded-xl px-4 py-3"
              style={{
                background: 'rgba(15,23,42,0.92)',
                border: `1px solid ${GOLD}55`,
                backdropFilter: 'blur(12px)',
                boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${GOLD}11`,
              }}
            >
              <p className="text-xs font-bold" style={{ color: GOLD, letterSpacing: '0.08em' }}>
                Est. 2019
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Delhi's #1 Rated Fine Dining
              </p>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Story Text ── */}
          <div className="lg:w-1/2 flex flex-col gap-8 lg:pl-4">
            {storyBlocks.map((block, i) => (
              <motion.div
                key={block.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' as const }}
              >
                <p
                  className="text-xs font-bold tracking-widest uppercase mb-2"
                  style={{ color: GOLD, letterSpacing: '0.2em' }}
                >
                  {block.label}
                </p>
                <p
                  style={{
                    color: MUTED,
                    lineHeight: 1.85,
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                  } as React.CSSProperties}
                >
                  {block.text}
                </p>
                {i < storyBlocks.length - 1 && (
                  <div className="mt-6" style={{ height: '1px', background: `linear-gradient(to right, ${GOLD}33, transparent)` }} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
