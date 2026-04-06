import { motion } from 'motion/react';

const GOLD = '#D4AF37';

export default function VisitCTA() {
  return (
    <section
      className="py-16 px-4"
      style={{ background: `linear-gradient(135deg, ${GOLD} 0%, #C9A227 40%, #B8962E 70%, #9A7D25 100%)` }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#0F172A',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Come Experience The Salted Olive
          </h2>

          <p
            className="mt-4 max-w-lg mx-auto"
            style={{
              color: 'rgba(15,23,42,0.68)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
              fontFamily: "'Cormorant Garamond', serif",
              lineHeight: 1.65,
            }}
          >
            Book your table today and let us craft an evening you will never forget.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="/reservations"
              className="px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg"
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
              Reserve a Table
            </a>
            <a
              href="/#menu"
              className="px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200"
              style={{
                border: '2px solid #0F172A',
                color: '#0F172A',
                background: 'transparent',
                fontFamily: "'Playfair Display', serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(15,23,42,0.1)';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              View Our Menu
            </a>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm" style={{ color: 'rgba(15,23,42,0.6)' }}>
            <span>📍 DLF Emporio, Vasant Kunj, New Delhi</span>
            <span className="hidden sm:block" style={{ color: 'rgba(15,23,42,0.35)' }}>|</span>
            <span>📞 +91 11 4567 8900</span>
            <span className="hidden sm:block" style={{ color: 'rgba(15,23,42,0.35)' }}>|</span>
            <span>⏰ Lunch 12PM · Dinner 7PM</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
