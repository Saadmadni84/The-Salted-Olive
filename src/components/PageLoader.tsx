import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GOLD = '#D4AF37';

// Only show loader once per browser session
const SESSION_KEY = 'tso_loaded';

export default function PageLoader() {
  const [visible, setVisible] = useState(() => {
    // Don't show if already loaded this session
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem(SESSION_KEY);
    }
    return false;
  });

  useEffect(() => {
    if (!visible) return;
    // Mark as loaded
    sessionStorage.setItem(SESSION_KEY, '1');
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' as const }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#0A0F1A' }}
        >
          {/* Ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(ellipse 50% 40% at 50% 50%, ${GOLD}0A 0%, transparent 70%)` }}
          />

          {/* Spinning olive */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' as const }}
            className="mb-7 relative"
          >
            {/* Outer ring */}
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="absolute inset-0">
              <circle
                cx="36" cy="36" r="33"
                stroke={GOLD}
                strokeWidth="1"
                strokeDasharray="8 5"
                opacity="0.4"
              />
            </svg>
            {/* Olive icon */}
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <ellipse cx="36" cy="38" rx="11" ry="18" fill={GOLD} opacity="0.92" />
              <ellipse cx="36" cy="38" rx="5.5" ry="11" fill="#0A0F1A" opacity="0.5" />
              <circle cx="36" cy="26" r="3.5" fill="#0A0F1A" />
              <path d="M36 18 C30 12, 20 16, 23 24" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </svg>
          </motion.div>

          {/* Brand name */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: '1.6rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            The Salted Olive
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.38)',
              fontSize: '0.9rem',
              fontStyle: 'italic',
              marginTop: '6px',
              letterSpacing: '0.06em',
            }}
          >
            Italian Soul · Indian Spirit
          </motion.p>

          {/* Progress bar */}
          <div
            className="mt-10 rounded-full overflow-hidden"
            style={{ width: '140px', height: '2px', background: 'rgba(255,255,255,0.08)' }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.0, ease: 'easeInOut' as const }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(to right, ${GOLD}88, ${GOLD})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
