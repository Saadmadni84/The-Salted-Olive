import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  User, Mail, Phone, ChevronDown, MessageSquare,
  MapPin, ExternalLink, CheckCircle, Loader2,
  Clock, Car, Navigation
} from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const INPUT_BG = '#0F172A';
const MUTED = '#94A3B8';

/* ─── Live open/closed status ─── */
function useIsOpen() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun,1=Mon...6=Sat
  const h = now.getHours();
  const m = now.getMinutes();
  const mins = h * 60 + m;

  // Lunch 12:00–15:30 (Mon–Fri) / 11:30–16:00 (Sat–Sun)
  const lunchStart = (day === 0 || day === 6) ? 11 * 60 + 30 : 12 * 60;
  const lunchEnd   = (day === 0 || day === 6) ? 16 * 60 : 15 * 60 + 30;
  // Dinner 19:00–23:30 (Mon–Thu/Sun) / 19:00–00:30 next day (Fri–Sat)
  const dinnerStart = 19 * 60;
  const dinnerEnd   = (day === 5 || day === 6) ? 24 * 60 + 30 : 23 * 60 + 30;

  const open = (mins >= lunchStart && mins < lunchEnd) || (mins >= dinnerStart && mins < dinnerEnd);
  return open;
}

/* ─── Shared input style ─── */
const inputStyle: React.CSSProperties = {
  background: INPUT_BG,
  border: `1px solid #334155`,
  borderRadius: '12px',
  color: '#F8FAFC',
  padding: '13px 14px 13px 42px',
  width: '100%',
  fontSize: '16px', /* Prevents iOS zoom */
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  fontFamily: 'inherit',
};

function InputWrapper({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="relative">
      <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: GOLD }} />
      {children}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' as const }}
      className="rounded-2xl p-5 transition-all duration-300"
      style={{
        background: CARD_BG,
        borderLeft: `4px solid ${GOLD}`,
        border: `1px solid ${GOLD}22`,
        borderLeftWidth: '4px',
        borderLeftColor: GOLD,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 24px ${GOLD}18, 0 8px 24px rgba(0,0,0,0.4)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} style={{ color: GOLD }} />
        <h3 style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontWeight: 600, fontSize: '1rem' }}>
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );
}

const subjects = [
  { emoji: '💬', label: 'General Enquiry' },
  { emoji: '📅', label: 'Reservation Help' },
  { emoji: '🎉', label: 'Private Dining & Events' },
  { emoji: '💼', label: 'Corporate Booking' },
  { emoji: '🤝', label: 'Partnerships & Collaborations' },
  { emoji: '👨‍🍳', label: 'Career Opportunities' },
  { emoji: '📝', label: 'Feedback & Suggestions' },
  { emoji: '📸', label: 'Media & Press' },
];

export default function ContactSection() {
  const isOpen = useIsOpen();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', newsletter: false });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = GOLD;
    e.currentTarget.style.boxShadow = `0 0 0 3px ${GOLD}22`;
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = '#334155';
    e.currentTarget.style.boxShadow = 'none';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1800);
  };

  return (
    <section id="contact" style={{ background: '#0F172A' }} className="py-24">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: 'easeOut' as const }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: GOLD, letterSpacing: '0.3em' }}>
            ✦ Get In Touch ✦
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
            We Would Love To<br />Hear From You
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.6)',
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              fontStyle: 'italic',
              lineHeight: 1.7,
            }}
          >
            Whether it's a question, feedback, or just to say hello —<br />
            our doors and inboxes are always open
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <svg width="44" height="22" viewBox="0 0 48 24" fill="none">
              <path d="M24 12 C20 6, 10 4, 4 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <path d="M24 12 C28 6, 38 4, 44 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <ellipse cx="14" cy="7" rx="4" ry="2.5" transform="rotate(-30 14 7)" fill={GOLD} opacity="0.75" />
              <ellipse cx="34" cy="7" rx="4" ry="2.5" transform="rotate(30 34 7)" fill={GOLD} opacity="0.75" />
              <circle cx="24" cy="12" r="2.5" fill={GOLD} />
            </svg>
            <div style={{ height: '1px', width: '60px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[55%_43%] gap-8 items-start">

          {/* ── LEFT: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: 'easeOut' as const }}
            className="rounded-3xl p-8 md:p-10"
            style={{
              background: CARD_BG,
              border: `1px solid ${GOLD}44`,
              backdropFilter: 'blur(12px)',
            }}
          >
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: '1.4rem', fontWeight: 700, marginBottom: '28px' }}>
              Send Us a Message
            </h3>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 gap-4 text-center"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: `${GOLD}22`, border: `2px solid ${GOLD}` }}>
                  <CheckCircle size={28} style={{ color: GOLD }} />
                </div>
                <p style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: '1.3rem', fontWeight: 700 }}>
                  Message Sent!
                </p>
                <p style={{ color: MUTED, fontSize: '0.9rem' }}>
                  We'll respond within 2 hours. Thank you for reaching out.
                </p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', subject: '', message: '', newsletter: false }); }}
                  className="mt-2 text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200"
                  style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider" style={{ color: MUTED }}>Full Name</label>
                    <InputWrapper icon={User}>
                      <input
                        type="text"
                        placeholder="Arjun Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        style={inputStyle}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </InputWrapper>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider" style={{ color: MUTED }}>Email Address</label>
                    <InputWrapper icon={Mail}>
                      <input
                        type="email"
                        placeholder="arjun@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        style={inputStyle}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </InputWrapper>
                  </div>
                </div>

                {/* Row 2: Phone + Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider" style={{ color: MUTED }}>Phone Number</label>
                    <InputWrapper icon={Phone}>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={inputStyle}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </InputWrapper>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider" style={{ color: MUTED }}>Subject</label>
                    <div className="relative">
                      <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: GOLD }} />
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        required
                        style={{ ...inputStyle, paddingLeft: '14px', paddingRight: '36px', appearance: 'none', cursor: 'pointer' }}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      >
                        <option value="" disabled style={{ background: INPUT_BG }}>Select a subject</option>
                        {subjects.map((s) => (
                          <option key={s.label} value={s.label} style={{ background: INPUT_BG }}>
                            {s.emoji} {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Row 3: Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: MUTED }}>Your Message</label>
                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-3 top-3.5 pointer-events-none" style={{ color: GOLD }} />
                    <textarea
                      rows={5}
                      placeholder="Tell us what's on your mind... We read every message."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      style={{ ...inputStyle, paddingTop: '12px', resize: 'vertical', minHeight: '120px' }}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>

                {/* Row 4: Newsletter checkbox */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5 flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={form.newsletter}
                      onChange={(e) => setForm({ ...form, newsletter: e.target.checked })}
                      className="sr-only"
                    />
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200"
                      style={{
                        background: form.newsletter ? GOLD : 'transparent',
                        border: `2px solid ${form.newsletter ? GOLD : '#334155'}`,
                      }}
                    >
                      {form.newsletter && (
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4L3.5 6.5L9 1" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm leading-relaxed" style={{ color: MUTED }}>
                    I'd like to receive exclusive offers and event invitations via email
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                    color: '#0F172A',
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1rem',
                    boxShadow: `0 0 24px ${GOLD}33`,
                    opacity: status === 'loading' ? 0.8 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (status !== 'loading') {
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 40px ${GOLD}66`;
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 24px ${GOLD}33`;
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                  }}
                >
                  {status === 'loading' ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending...</>
                  ) : (
                    <>Send Message ✨</>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* ── RIGHT: Info Cards ── */}
          <div className="flex flex-col gap-4">

            {/* Visit Us */}
            <InfoCard icon={MapPin} title="Our Location">
              <div className="text-sm leading-relaxed" style={{ color: '#F8FAFC' }}>
                <p className="font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>The Salted Olive</p>
                <p style={{ color: MUTED }}>Level 2, DLF Emporio</p>
                <p style={{ color: MUTED }}>Nelson Mandela Marg</p>
                <p style={{ color: MUTED }}>Vasant Kunj, New Delhi – 110070</p>
                <p className="text-xs mt-1.5 italic" style={{ color: `${GOLD}cc` }}>Opposite Vasant Kunj Metro Station</p>
              </div>
              <a
                href="https://maps.google.com/?q=DLF+Emporio+Vasant+Kunj+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200"
                style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'transparent' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
              >
                <Navigation size={12} /> Get Directions <ExternalLink size={11} />
              </a>
            </InfoCard>

            {/* Call Us */}
            <InfoCard icon={Phone} title="Phone & WhatsApp">
              <div className="flex flex-col gap-2 text-sm">
                {[
                  { label: 'Reservations', number: '+91 11 4567 8900', wa: false },
                  { label: 'WhatsApp', number: '+91 98765 43210', wa: true },
                  { label: 'Private Dining', number: '+91 11 4567 8901', wa: false },
                  { label: 'Events Team', number: '+91 98765 43211', wa: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span style={{ color: MUTED, fontSize: '0.8rem' }}>{item.label}</span>
                    <a
                      href={item.wa ? `https://wa.me/91${item.number.replace(/\D/g, '').slice(-10)}` : `tel:${item.number.replace(/\s/g, '')}`}
                      className="font-semibold transition-colors duration-200"
                      style={{ color: item.wa ? '#25D366' : '#F8FAFC', fontSize: '0.85rem' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = item.wa ? '#25D366' : '#F8FAFC'; }}
                    >
                      {item.wa && <span className="mr-1">💬</span>}{item.number}
                    </a>
                  </div>
                ))}
              </div>
            </InfoCard>

            {/* Email */}
            <InfoCard icon={Mail} title="Email">
              <div className="flex flex-col gap-1.5 text-sm">
                {[
                  { label: 'General', email: 'hello@thesaltedolive.in' },
                  { label: 'Reservations', email: 'reservations@thesaltedolive.in' },
                  { label: 'Events', email: 'events@thesaltedolive.in' },
                  { label: 'Careers', email: 'careers@thesaltedolive.in' },
                  { label: 'Press', email: 'press@thesaltedolive.in' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-2 flex-wrap">
                    <span style={{ color: MUTED, fontSize: '0.78rem', flexShrink: 0 }}>{item.label}</span>
                    <a
                      href={`mailto:${item.email}`}
                      className="text-xs font-medium transition-colors duration-200 truncate"
                      style={{ color: '#F8FAFC' }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#F8FAFC'; }}
                    >
                      {item.email}
                    </a>
                  </div>
                ))}
              </div>
            </InfoCard>

            {/* Opening Hours */}
            <InfoCard icon={Clock} title="We're Open">
              <div className="text-xs flex flex-col gap-2" style={{ color: MUTED }}>
                <div>
                  <p className="font-bold uppercase tracking-wider mb-1" style={{ color: GOLD, fontSize: '0.7rem' }}>Lunch</p>
                  <p>Mon – Fri: 12:00 PM – 3:30 PM</p>
                  <p>Sat – Sun: 11:30 AM – 4:00 PM</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider mb-1" style={{ color: GOLD, fontSize: '0.7rem' }}>Dinner</p>
                  <p>Mon – Thu: 7:00 PM – 11:30 PM</p>
                  <p>Fri – Sat: 7:00 PM – 12:30 AM</p>
                  <p>Sunday: 7:00 PM – 11:00 PM</p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-wider mb-1" style={{ color: GOLD, fontSize: '0.7rem' }}>Bar</p>
                  <p>Fri – Sat: Open till 1:00 AM</p>
                  <p>Sun – Thu: Open till 11:30 PM</p>
                </div>
                <div className="flex items-center gap-2 mt-1 pt-2" style={{ borderTop: `1px solid ${GOLD}22` }}>
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: isOpen ? '#22C55E' : '#EF4444', boxShadow: `0 0 6px ${isOpen ? '#22C55E' : '#EF4444'}` }}
                  />
                  <span className="font-bold text-xs" style={{ color: isOpen ? '#22C55E' : '#EF4444' }}>
                    {isOpen ? 'Currently Open' : 'Currently Closed'}
                  </span>
                </div>
              </div>
            </InfoCard>

            {/* Parking */}
            <InfoCard icon={Car} title="Getting Here">
              <div className="flex flex-col gap-1.5 text-xs" style={{ color: MUTED }}>
                {[
                  { icon: '🚗', text: 'Complimentary Valet Parking' },
                  { icon: '🅿️', text: 'DLF Emporio Basement Parking (Free 3hrs)' },
                  { icon: '🚇', text: 'Nearest Metro: Vasant Kunj (800m)' },
                  { icon: '🚕', text: 'Uber/Ola: Search "The Salted Olive Emporio"' },
                  { icon: '✈️', text: '25 min from IGI Airport' },
                  { icon: '📍', text: 'GPS: 28.5355° N, 77.1578° E' },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-2">
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </InfoCard>

          </div>
        </div>
      </div>
    </section>
  );
}
