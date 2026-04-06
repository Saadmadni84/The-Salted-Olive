import { motion } from 'motion/react';

const GOLD = '#D4AF37';

export default function GalleryHeader() {
  return (
    <section
      className="relative flex items-center justify-center text-center overflow-hidden"
      style={{ minHeight: '52vh' }}
    >
      {/* Background image */}
      <img
        src="/airo-assets/images/gallery/dining-room-wide"
        alt="The Salted Olive dining room"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'brightness(0.3) saturate(1.1)' }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(8,14,26,0.6) 0%, rgba(15,23,42,0.82) 100%)' }}
      />
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 55% 45% at 50% 65%, ${GOLD}0E 0%, transparent 70%)` }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-xs font-bold tracking-widest uppercase mb-4"
          style={{ color: GOLD, letterSpacing: '0.3em' }}
        >
          ✦ Gallery ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' as const }}
          style={{
            fontFamily: "'Playfair Display', serif",
            color: GOLD,
            fontSize: 'clamp(2.4rem, 6vw, 3.75rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            textShadow: '0 4px 30px rgba(0,0,0,0.5)',
          }}
        >
          A Feast For The Eyes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: 'easeOut' as const }}
          className="mt-4 max-w-lg mx-auto"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: 'rgba(255,255,255,0.72)',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontStyle: 'italic',
            fontWeight: 300,
            lineHeight: 1.65,
          }}
        >
          Every plate is a canvas. Every corner tells a story.
          <br />
          Step inside the world of The Salted Olive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' as const }}
          className="flex items-center justify-center gap-3 mt-7"
        >
          <div style={{ height: '1px', width: '60px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
          <svg width="44" height="22" viewBox="0 0 48 24" fill="none">
            <path d="M24 12 C20 6, 10 4, 4 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M24 12 C28 6, 38 4, 44 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <ellipse cx="14" cy="7" rx="4" ry="2.5" transform="rotate(-30 14 7)" fill={GOLD} opacity="0.75" />
            <ellipse cx="34" cy="7" rx="4" ry="2.5" transform="rotate(30 34 7)" fill={GOLD} opacity="0.75" />
            <circle cx="24" cy="12" r="2.5" fill={GOLD} />
          </svg>
          <div style={{ height: '1px', width: '60px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
        </motion.div>
      </div>
    </section>
  );
}
