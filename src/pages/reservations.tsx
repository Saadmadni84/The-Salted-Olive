import { useState } from 'react';
import { motion } from 'motion/react';
import ExperienceSelector, { ExperienceType } from '@/components/reservations/ExperienceSelector';
import ReservationForm from '@/components/reservations/ReservationForm';
import PrivateDiningShowcase from '@/components/reservations/PrivateDiningShowcase';
import CelebrationPackages from '@/components/reservations/CelebrationPackages';
import WhatsAppCTA, { WhatsAppFloatingButton } from '@/components/reservations/WhatsAppCTA';

const GOLD = '#D4AF37';
const SECTION_BG = '#0F172A';

export default function ReservationsPage() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceType>('regular');

  return (
    <>
      <title>Reservations — The Salted Olive</title>
      <meta
        name="description"
        content="Reserve your table at The Salted Olive. Choose from regular dining, Chef's Table tasting menu, or exclusive private dining experiences in New Delhi."
      />

      {/* ── Hero Banner ── */}
      <section
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{ minHeight: '60vh' }}
      >
        {/* Background image */}
        <img
          src="/airo-assets/images/pages/reservations/hero"
          alt="The Salted Olive dining room"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.45) saturate(1.1)' }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(15,23,42,0.72)' }}
        />
        {/* Ambient gold glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 50% at 50% 70%, ${GOLD}0D 0%, transparent 70%)` }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' as const }}
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: GOLD, letterSpacing: '0.3em' }}
          >
            ✦ Reservations ✦
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' as const }}
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            Reserve Your Evening
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: 'easeOut' as const }}
            className="mt-4 max-w-xl mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.75)',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              lineHeight: 1.65,
            }}
          >
            Every table at The Salted Olive is a stage for an unforgettable experience
          </motion.p>

          {/* Olive branch divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' as const }}
            className="flex items-center justify-center gap-3 mt-7"
          >
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <svg width="40" height="20" viewBox="0 0 48 24" fill="none">
              <path d="M24 12 C20 6, 10 4, 4 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              <path d="M24 12 C28 6, 38 4, 44 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              <ellipse cx="14" cy="7" rx="4" ry="2.5" transform="rotate(-30 14 7)" fill={GOLD} opacity="0.7"/>
              <ellipse cx="34" cy="7" rx="4" ry="2.5" transform="rotate(30 34 7)" fill={GOLD} opacity="0.7"/>
              <circle cx="24" cy="12" r="2.5" fill={GOLD}/>
            </svg>
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </motion.div>
        </div>
      </section>

      {/* ── Experience Selector + Form ── */}
      <section id="reservations" style={{ background: SECTION_BG }} className="py-16">
        <ExperienceSelector selected={selectedExperience} onSelect={setSelectedExperience} />

        <div className="max-w-7xl mx-auto px-4">
          <ReservationForm selectedExperience={selectedExperience} />
        </div>
      </section>

      {/* ── Private Dining Showcase ── */}
      <PrivateDiningShowcase />

      {/* ── Celebration Packages ── */}
      <CelebrationPackages />

      {/* ── WhatsApp CTA Banner ── */}
      <WhatsAppCTA />

      {/* ── Floating WhatsApp Button (always visible) ── */}
      <WhatsAppFloatingButton />
    </>
  );
}
