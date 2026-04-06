import { motion } from 'motion/react';
import MenuSection from '@/components/MenuSection';
import NewsletterSection from '@/components/contact/NewsletterSection';

const GOLD = '#D4AF37';

export default function HomePage() {
  return (
    <>
      <title>The Salted Olive — Italian Soul & Indian Spirit | Delhi Fine Dining</title>
      <meta
        name="description"
        content="The Salted Olive — Delhi's premier Italian-Indian fusion restaurant at DLF Emporio, Vasant Kunj. Handcrafted pasta, wood-fired pizzas, prime mains, and signature cocktails by Chef Marco Rossi."
      />

      {/* ── Hero ── */}
      <section
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{ minHeight: '100svh' }}
      >
        {/* Background image */}
        <img
          src="/airo-assets/images/pages/about/hero"
          alt="The Salted Olive restaurant interior"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.28) saturate(1.15)' }}
          loading="eager"
        />

        {/* Deep gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(8,14,26,0.55) 0%, rgba(15,23,42,0.72) 60%, rgba(8,14,26,0.95) 100%)',
          }}
        />

        {/* Ambient gold glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 70% 55% at 50% 55%, ${GOLD}12 0%, transparent 65%)`,
          }}
        />

        {/* Decorative grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(${GOLD} 1px, transparent 1px), linear-gradient(90deg, ${GOLD} 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 py-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
            className="text-xs font-bold tracking-widest uppercase mb-6"
            style={{ color: GOLD, letterSpacing: '0.32em' }}
          >
            ✦ Est. 2019 · New Delhi, India ✦
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' as const }}
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#FFFFFF',
              fontSize: 'clamp(3.2rem, 9vw, 6.5rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.01em',
              textShadow: '0 4px 40px rgba(0,0,0,0.6)',
            }}
          >
            The Salted
            <br />
            <span style={{ color: GOLD }}>Olive</span>
          </motion.h1>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' as const }}
            className="flex items-center justify-center gap-3 mt-6 mb-6"
          >
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to right, transparent, ${GOLD}88)` }} />
            <svg width="40" height="20" viewBox="0 0 48 24" fill="none">
              <path d="M24 12 C20 6, 10 4, 4 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <path d="M24 12 C28 6, 38 4, 44 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <ellipse cx="14" cy="7" rx="4" ry="2.5" transform="rotate(-30 14 7)" fill={GOLD} opacity="0.7" />
              <ellipse cx="34" cy="7" rx="4" ry="2.5" transform="rotate(30 34 7)" fill={GOLD} opacity="0.7" />
              <circle cx="24" cy="12" r="2.5" fill={GOLD} />
            </svg>
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to left, transparent, ${GOLD}88)` }} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: 'easeOut' as const }}
            className="max-w-xl mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.72)',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.45rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              lineHeight: 1.65,
            }}
          >
            Where the warmth of Italian tradition meets the bold soul of Indian spice.
            A dining experience unlike any other.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: 'easeOut' as const }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#menu"
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-bold tracking-wide transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                color: '#0A0F1A',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1rem',
                boxShadow: `0 0 32px ${GOLD}44`,
                minWidth: '200px',
                textAlign: 'center',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 50px ${GOLD}77`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 32px ${GOLD}44`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Explore Our Menu
            </a>
            <a
              href="/reservations"
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-bold tracking-wide transition-all duration-200"
              style={{
                border: `1.5px solid ${GOLD}99`,
                color: GOLD,
                background: 'transparent',
                fontFamily: "'Playfair Display', serif",
                fontSize: '1rem',
                minWidth: '200px',
                textAlign: 'center',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`;
                (e.currentTarget as HTMLAnchorElement).style.borderColor = GOLD;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = `${GOLD}99`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Reserve a Table
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-5 mt-12"
          >
            {[
              { icon: '⭐', text: '4.9 Google Rating' },
              { icon: '🏆', text: 'Best Fine Dining 2024' },
              { icon: '🍽️', text: 'Michelin Recommended' },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-1.5">
                <span className="text-sm">{b.icon}</span>
                <span className="text-xs font-semibold tracking-wide" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  {b.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: `${GOLD}77`, letterSpacing: '0.25em' }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const }}
            style={{ width: '1px', height: '40px', background: `linear-gradient(to bottom, ${GOLD}88, transparent)` }}
          />
        </motion.div>
      </section>

      {/* ── Menu Section ── */}
      <div id="menu" style={{ scrollMarginTop: '68px' }}>
        <MenuSection />
      </div>

      {/* ── Newsletter teaser on homepage ── */}
      <NewsletterSection />
    </>
  );
}
