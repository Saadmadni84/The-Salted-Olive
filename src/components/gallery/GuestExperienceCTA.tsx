import { motion } from 'motion/react';
import { MessageCircle, Lock, CheckCircle, CreditCard, Phone } from 'lucide-react';

const GOLD = '#D4AF37';

const trustBadges = [
  { icon: Lock, label: 'Secure Booking' },
  { icon: CheckCircle, label: 'Instant Confirmation' },
  { icon: CreditCard, label: 'No Advance Payment' },
  { icon: Phone, label: '24/7 Concierge Support' },
];

export default function GuestExperienceCTA() {
  return (
    <section className="relative flex items-center justify-center text-center overflow-hidden py-24">
      {/* Background */}
      <img
        src="/airo-assets/images/gallery/cta-background"
        alt="The Salted Olive"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'brightness(0.35) saturate(1.1)' }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(15,23,42,0.78)' }} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 60% 50% at 50% 60%, ${GOLD}0C 0%, transparent 70%)` }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: GOLD, letterSpacing: '0.3em' }}>
            ✦ Your Table Awaits ✦
          </p>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Ready To Create
            <br />
            Your Own Story?
          </h2>

          <p
            className="mt-4 max-w-xl mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.72)',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              fontStyle: 'italic',
              lineHeight: 1.65,
            }}
          >
            Join 12,000+ guests who have made The Salted Olive their favorite dining destination in Delhi
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
            <a
              href="/reservations"
              className="px-9 py-4 rounded-xl font-bold text-sm transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                color: '#0F172A',
                fontFamily: "'Playfair Display', serif",
                boxShadow: `0 0 30px ${GOLD}44`,
                fontSize: '0.95rem',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 50px ${GOLD}77`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 30px ${GOLD}44`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Reserve Your Evening
            </a>
            <a
              href="/#menu"
              className="px-9 py-4 rounded-xl font-bold text-sm transition-all duration-200"
              style={{
                border: `2px solid ${GOLD}88`,
                color: GOLD,
                background: 'transparent',
                fontFamily: "'Playfair Display', serif",
                fontSize: '0.95rem',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`;
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              Explore Our Menu
            </a>
          </div>

          {/* WhatsApp line */}
          <p className="mt-5 text-sm flex items-center justify-center gap-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
            <MessageCircle size={15} style={{ color: '#25D366' }} />
            <span>Same-day reservations available via WhatsApp</span>
            <a href="https://wa.me/919876543210" className="font-bold" style={{ color: '#25D366' }}>
              +91 98765 43210
            </a>
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  <Icon size={13} style={{ color: GOLD }} />
                  {badge.label}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
