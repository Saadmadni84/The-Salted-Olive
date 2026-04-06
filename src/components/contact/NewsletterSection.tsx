import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Loader2 } from 'lucide-react';

const GOLD = '#D4AF37';
const MUTED = '#94A3B8';

const perks = [
  { emoji: '✨', label: 'Early Access to Events' },
  { emoji: '🍽️', label: 'Secret Menu Items' },
  { emoji: '🎁', label: 'Birthday Surprises' },
];

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section
      style={{
        background: '#1E293B',
        borderTop: `1px solid ${GOLD}44`,
        borderBottom: `1px solid ${GOLD}44`,
      }}
      className="py-20"
    >
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: 'easeOut' as const }}
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: GOLD, letterSpacing: '0.3em' }}>
            Stay Connected
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Join The Inner Circle
          </h2>
          <p
            className="mt-4 max-w-lg mx-auto"
            style={{
              color: 'rgba(255,255,255,0.65)',
              fontSize: '1rem',
              lineHeight: 1.7,
            }}
          >
            Be the first to know about exclusive events, seasonal menus, chef collaborations,
            and members-only dining experiences
          </p>

          {/* Perks */}
          <div className="flex flex-wrap justify-center gap-3 mt-6 mb-8">
            {perks.map((p) => (
              <span
                key={p.label}
                className="text-xs font-bold px-4 py-2 rounded-full"
                style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: `${GOLD}0A` }}
              >
                {p.emoji} {p.label}
              </span>
            ))}
          </div>

          {/* Form */}
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: `${GOLD}22`, border: `2px solid ${GOLD}` }}
              >
                <CheckCircle size={24} style={{ color: GOLD }} />
              </div>
              <p style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: '1.2rem', fontWeight: 700 }}>
                Welcome to the Inner Circle!
              </p>
              <p style={{ color: MUTED, fontSize: '0.85rem' }}>
                Check your inbox for a welcome gift from us.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-5 py-4 text-sm"
                style={{
                  background: '#0F172A',
                  border: `1px solid ${GOLD}44`,
                  borderRight: 'none',
                  borderRadius: '12px 0 0 12px',
                  color: '#F8FAFC',
                  outline: 'none',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = GOLD;
                  e.currentTarget.style.boxShadow = `0 0 0 3px ${GOLD}22`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = `${GOLD}44`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-7 py-4 font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                  color: '#0F172A',
                  borderRadius: '0 12px 12px 0',
                  fontFamily: "'Playfair Display', serif",
                  boxShadow: `0 0 20px ${GOLD}33`,
                  minWidth: '120px',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 35px ${GOLD}66`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 20px ${GOLD}33`; }}
              >
                {status === 'loading' ? <Loader2 size={16} className="animate-spin" /> : 'Join Now'}
              </button>
            </form>
          )}

          {/* Trust text */}
          <p className="mt-4 text-xs" style={{ color: MUTED }}>
            🔒 No spam, ever. Unsubscribe anytime. Join 8,500+ food lovers already inside.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
