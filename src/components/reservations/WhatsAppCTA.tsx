import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X } from 'lucide-react';

const GOLD = '#D4AF37';
const WA_GREEN = '#25D366';

const WA_ICON = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export function WhatsAppFloatingButton() {
  const [tooltip, setTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold shadow-xl"
            style={{
              background: '#1E293B',
              border: `1px solid ${WA_GREEN}55`,
              color: '#F8FAFC',
              maxWidth: '220px',
              whiteSpace: 'nowrap',
            }}
          >
            <span>Book via WhatsApp</span>
            <button
              onClick={() => setTooltip(false)}
              className="ml-1 opacity-50 hover:opacity-100 transition-opacity"
              style={{ color: '#94A3B8' }}
              aria-label="Dismiss"
            >
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulse rings */}
      <div className="relative">
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{ background: WA_GREEN, opacity: 0.3 }}
        />
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{ background: WA_GREEN, opacity: 0.15, animationDelay: '0.4s' }}
        />
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-transform duration-200 hover:scale-110"
          style={{ background: WA_GREEN, color: '#fff' }}
          aria-label="Book via WhatsApp"
        >
          <WA_ICON />
        </a>
      </div>
    </div>
  );
}

export function WhatsAppBanner() {
  return (
    <section
      className="py-14 px-4"
      style={{ background: `linear-gradient(135deg, ${GOLD} 0%, #B8962E 50%, #9A7D25 100%)` }}
    >
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#0F172A',
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Skip the Wait — Book Instantly
          </h2>
          <p className="mt-2 text-sm" style={{ color: 'rgba(15,23,42,0.7)', fontStyle: 'italic' }}>
            Message us on WhatsApp for same-day reservations &amp; special requests
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg"
            style={{
              background: '#0F172A',
              color: '#F8FAFC',
              fontFamily: "'Playfair Display', serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = '#1E293B';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = '#0F172A';
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
            }}
          >
            <WA_ICON />
            WhatsApp Now
          </a>
          <p className="text-xs font-semibold" style={{ color: 'rgba(15,23,42,0.65)' }}>
            or call +91 11 4567 8900
          </p>
        </div>
      </div>
    </section>
  );
}

export default function WhatsAppCTA() {
  return (
    <>
      <WhatsAppBanner />
      <WhatsAppFloatingButton />
    </>
  );
}
