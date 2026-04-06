import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle } from 'lucide-react';

const GOLD = '#D4AF37';
const WA_GREEN = '#25D366';

export default function FloatingElements() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* ── WhatsApp button — z-[60] so it's above everything except mobile menu (z-40) ── */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[76px] lg:bottom-6 right-5 z-[60] flex items-center gap-2 group"
        aria-label="Chat on WhatsApp"
      >
        {/* Hover label */}
        <span
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none"
          style={{
            background: '#0A0F1A',
            color: '#F8FAFC',
            border: `1px solid ${WA_GREEN}44`,
            transform: 'translateX(-4px)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
          }}
        >
          Chat with us
        </span>

        <div className="relative">
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: `${WA_GREEN}33`, animationDuration: '2.2s' }}
          />
          <div
            className="relative w-[52px] h-[52px] rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
            style={{
              background: WA_GREEN,
              boxShadow: `0 4px 20px ${WA_GREEN}55`,
            }}
          >
            <MessageCircle size={22} fill="white" color="white" />
          </div>
        </div>
      </a>

      {/* ── Back to top — sits above WhatsApp ── */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-[140px] lg:bottom-[72px] right-5 z-[60] w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{
              background: '#0A0F1A',
              border: `1.5px solid ${GOLD}`,
              color: GOLD,
              boxShadow: `0 0 16px ${GOLD}33`,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 28px ${GOLD}66`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 16px ${GOLD}33`; }}
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Mobile sticky reservation bar — z-[55], above content but below mobile menu ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-[55] lg:hidden"
        style={{
          background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
          boxShadow: `0 -4px 24px ${GOLD}44`,
        }}
      >
        <a
          href="/reservations"
          className="flex items-center justify-center w-full font-bold"
          style={{
            color: '#0A0F1A',
            fontFamily: "'Playfair Display', serif",
            fontSize: '1rem',
            height: '56px',
            letterSpacing: '0.04em',
          }}
        >
          📅 Reserve Your Table
        </a>
      </div>
    </>
  );
}
