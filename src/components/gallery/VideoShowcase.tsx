import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Tv, Star, Users } from 'lucide-react';

const GOLD = '#D4AF37';

const pills = [
  { icon: Tv, label: 'Featured on NDTV Good Times' },
  { icon: Users, label: '5,000+ Instagram Community' },
  { icon: Star, label: '4.9 Rating on Google' },
];

export default function VideoShowcase() {
  const [hovered, setHovered] = useState(false);

  return (
    <section style={{ background: '#0F172A' }} className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-center mb-10"
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: GOLD, letterSpacing: '0.25em' }}>
            Watch
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            Experience The Salted Olive
          </h2>
          <p
            className="mt-3 max-w-lg mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
            }}
          >
            A 60 Second Journey Through Delhi's Finest Italian Fusion Experience
          </p>
        </motion.div>

        {/* Video player */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          className="relative rounded-2xl overflow-hidden cursor-pointer"
          style={{
            border: `2px solid ${GOLD}55`,
            boxShadow: `0 0 60px ${GOLD}18, 0 24px 48px rgba(0,0,0,0.6)`,
            aspectRatio: '16/9',
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Poster image */}
          <img
            src="/airo-assets/images/gallery/cta-background"
            alt="The Salted Olive video"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.45) saturate(1.1)' }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0" style={{ background: 'rgba(15,23,42,0.55)' }} />

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={hovered ? { scale: 1.12 } : { scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative flex items-center justify-center"
            >
              {/* Pulse rings */}
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' as const }}
                className="absolute rounded-full"
                style={{ width: '100px', height: '100px', background: `${GOLD}33` }}
              />
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.25, 0, 0.25] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5, ease: 'easeInOut' as const }}
                className="absolute rounded-full"
                style={{ width: '100px', height: '100px', background: `${GOLD}22` }}
              />

              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                  boxShadow: hovered ? `0 0 40px ${GOLD}88` : `0 0 20px ${GOLD}44`,
                  transition: 'box-shadow 0.3s ease',
                }}
              >
                <Play size={28} fill="#0F172A" color="#0F172A" style={{ marginLeft: '3px' }} />
              </div>
            </motion.div>
          </div>

          {/* Duration badge */}
          <div
            className="absolute bottom-4 right-4 px-3 py-1 rounded-lg text-xs font-bold"
            style={{ background: 'rgba(15,23,42,0.85)', color: GOLD, border: `1px solid ${GOLD}44` }}
          >
            1:00
          </div>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {pills.map((pill) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                style={{
                  border: `1px solid ${GOLD}55`,
                  color: GOLD,
                  background: `${GOLD}0A`,
                }}
              >
                <Icon size={13} />
                {pill.label}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
