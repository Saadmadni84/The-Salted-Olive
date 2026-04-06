import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  User, Phone, Mail, Users, Calendar, Clock,
  FileText, MapPin, MessageSquare, Check, Loader2
} from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const INPUT_BG = '#0F172A';
const BORDER = '#334155';
const DESC_COLOR = '#94A3B8';
const WHITE = '#F8FAFC';

type ExperienceType = 'regular' | 'chefs-table' | 'private';

interface ReservationFormProps {
  selectedExperience: ExperienceType;
}

const occasionMap: Record<ExperienceType, string> = {
  regular: 'regular',
  'chefs-table': 'chefs-table',
  private: 'private-party',
};

const occasions = [
  { value: 'regular', label: '🍽️ Regular Dining' },
  { value: 'anniversary', label: '💑 Anniversary Dinner' },
  { value: 'birthday', label: '🎂 Birthday Celebration' },
  { value: 'business', label: '💼 Business Dinner' },
  { value: 'proposal', label: '💍 Marriage Proposal' },
  { value: 'private-party', label: '🎉 Private Party' },
  { value: 'family', label: '👨‍👩‍👧 Family Gathering' },
  { value: 'graduation', label: '🎓 Graduation Dinner' },
  { value: 'chefs-table', label: "⭐ Chef's Tasting Menu" },
];

const guestOptions = [
  '1 Guest', '2 Guests', '3–4 Guests', '5–6 Guests', '7–10 Guests', 'Large Party (10+)',
];

const lunchSlots = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM'];
const dinnerSlots = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

const addOns = [
  { id: 'chefs-menu', label: "Add Chef's Tasting Menu", price: '₹8,500/person' },
  { id: 'wine-pairing', label: 'Wine Pairing Experience', price: '+₹3,500/person' },
  { id: 'flowers', label: 'Flower Decoration Setup', price: '+₹2,500' },
  { id: 'cake', label: 'Custom Cake Arrangement', price: '+₹1,800' },
  { id: 'private-room', label: 'Private Room Request', price: '' },
  { id: 'surprise', label: 'Surprise Setup Request', price: '' },
];

const infoHours = [
  { label: 'Lunch', lines: ['Mon–Fri: 12:00 PM – 3:30 PM', 'Sat–Sun: 11:30 AM – 4:00 PM'] },
  { label: 'Dinner', lines: ['Mon–Thu: 7:00 PM – 11:30 PM', 'Fri–Sat: 7:00 PM – 12:30 AM', 'Sunday: 7:00 PM – 11:00 PM'] },
  { label: 'Bar', lines: ['Open till 1:00 AM (Fri–Sat)'] },
];

function InputField({
  label, icon: Icon, children, error,
}: {
  label: string;
  icon: React.ElementType;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold tracking-wide uppercase flex items-center gap-1.5" style={{ color: GOLD, letterSpacing: '0.1em' }}>
        <Icon size={12} style={{ color: GOLD }} />
        {label}
      </label>
      {children}
      {error && <p className="text-xs" style={{ color: '#F87171' }}>{error}</p>}
    </div>
  );
}

const inputStyle = {
  background: INPUT_BG,
  border: `1px solid ${BORDER}`,
  color: WHITE,
  borderRadius: '12px',
  height: '52px',
  padding: '0 16px',
  fontSize: '0.9rem',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{
        ...inputStyle,
        borderColor: focused ? GOLD : BORDER,
        boxShadow: focused ? `0 0 0 3px ${GOLD}22` : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{
        ...inputStyle,
        borderColor: focused ? GOLD : BORDER,
        boxShadow: focused ? `0 0 0 3px ${GOLD}22` : 'none',
        cursor: 'pointer',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23D4AF37' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 16px center',
        paddingRight: '40px',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      style={{
        background: INPUT_BG,
        border: `1px solid ${focused ? GOLD : BORDER}`,
        color: WHITE,
        borderRadius: '12px',
        padding: '14px 16px',
        fontSize: '0.9rem',
        outline: 'none',
        width: '100%',
        resize: 'vertical',
        minHeight: '110px',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: focused ? `0 0 0 3px ${GOLD}22` : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export default function ReservationForm({ selectedExperience }: ReservationFormProps) {
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '',
    date: '',
    time: '',
    occasion: occasionMap[selectedExperience] ?? 'regular',
    requests: '',
  });
  const [addOnsSelected, setAddOnsSelected] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const toggleAddOn = (id: string) => {
    setAddOnsSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.guests) e.guests = 'Please select number of guests';
    if (!form.date) e.date = 'Please select a date';
    if (!form.time) e.time = 'Please select a time';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1800);
  };

  return (
    <div
      className="rounded-3xl overflow-hidden"
      style={{
        background: CARD_BG,
        border: `1px solid ${GOLD}55`,
        boxShadow: `0 0 60px ${GOLD}11, 0 24px 60px rgba(0,0,0,0.5)`,
      }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* ── LEFT: Form ── */}
        <div className="flex-1 p-8 lg:p-10" style={{ minWidth: 0 }}>
          <h2
            className="mb-8"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              fontWeight: 700,
            }}
          >
            Book Your Table
          </h2>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="flex flex-col items-center justify-center py-16 text-center gap-4"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: `${GOLD}22`, border: `2px solid ${GOLD}` }}
              >
                <Check size={36} style={{ color: GOLD }} strokeWidth={2.5} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: WHITE, fontSize: '1.5rem', fontWeight: 700 }}>
                Reservation Confirmed!
              </h3>
              <p style={{ color: DESC_COLOR, maxWidth: '320px', lineHeight: 1.6 }}>
                We've sent a confirmation to <strong style={{ color: WHITE }}>{form.email}</strong>. Our team will reach you on WhatsApp shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 px-6 py-2.5 rounded-xl text-sm font-bold"
                style={{ border: `1px solid ${GOLD}`, color: GOLD, background: 'transparent', fontFamily: "'Playfair Display', serif" }}
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Your Name" icon={User} error={errors.name}>
                  <StyledInput
                    type="text"
                    placeholder="Mr. Arjun Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </InputField>
                <InputField label="Contact Number" icon={Phone} error={errors.phone}>
                  <StyledInput
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </InputField>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Email Address" icon={Mail} error={errors.email}>
                  <StyledInput
                    type="email"
                    placeholder="arjun@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </InputField>
                <InputField label="Number of Guests" icon={Users} error={errors.guests}>
                  <StyledSelect
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  >
                    <option value="" style={{ background: INPUT_BG }}>Select guests</option>
                    {guestOptions.map((g) => (
                      <option key={g} value={g} style={{ background: INPUT_BG }}>{g}</option>
                    ))}
                  </StyledSelect>
                </InputField>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Preferred Date" icon={Calendar} error={errors.date}>
                  <StyledInput
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    style={{ colorScheme: 'dark' } as React.CSSProperties}
                  />
                </InputField>
                <InputField label="Preferred Time" icon={Clock} error={errors.time}>
                  <StyledSelect
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                  >
                    <option value="" style={{ background: INPUT_BG }}>Select time</option>
                    <optgroup label="Lunch" style={{ background: INPUT_BG }}>
                      {lunchSlots.map((t) => <option key={t} value={t} style={{ background: INPUT_BG }}>{t}</option>)}
                    </optgroup>
                    <optgroup label="Dinner" style={{ background: INPUT_BG }}>
                      {dinnerSlots.map((t) => <option key={t} value={t} style={{ background: INPUT_BG }}>{t}</option>)}
                    </optgroup>
                  </StyledSelect>
                </InputField>
              </div>

              {/* Row 4 */}
              <InputField label="Dining Occasion" icon={FileText}>
                <StyledSelect
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                >
                  {occasions.map((o) => (
                    <option key={o.value} value={o.value} style={{ background: INPUT_BG }}>{o.label}</option>
                  ))}
                </StyledSelect>
              </InputField>

              {/* Row 5 */}
              <InputField label="Special Requests" icon={MessageSquare}>
                <StyledTextarea
                  placeholder="Any dietary requirements, allergies, special arrangements, cake orders, flower decorations..."
                  value={form.requests}
                  onChange={(e) => setForm({ ...form, requests: e.target.value })}
                />
              </InputField>

              {/* Add-ons */}
              <div>
                <p className="text-xs font-bold tracking-wide uppercase mb-3" style={{ color: GOLD, letterSpacing: '0.1em' }}>
                  Enhance Your Experience
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {addOns.map((addon) => {
                    const checked = addOnsSelected.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className="flex items-center gap-3 cursor-pointer rounded-xl px-4 py-3 transition-all duration-150"
                        style={{
                          background: checked ? `${GOLD}11` : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${checked ? GOLD + '55' : BORDER}`,
                        }}
                      >
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-150"
                          style={{
                            background: checked ? GOLD : 'transparent',
                            border: `1.5px solid ${checked ? GOLD : BORDER}`,
                          }}
                          onClick={() => toggleAddOn(addon.id)}
                        >
                          {checked && <Check size={11} style={{ color: '#0F172A' }} strokeWidth={3} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm" style={{ color: WHITE }}>{addon.label}</p>
                          {addon.price && (
                            <p className="text-xs" style={{ color: GOLD }}>{addon.price}</p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <div className="mt-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    background: GOLD,
                    color: '#0F172A',
                    fontFamily: "'Playfair Display', serif",
                    boxShadow: `0 0 24px ${GOLD}44`,
                    fontSize: '1rem',
                    letterSpacing: '0.02em',
                  }}
                  onMouseEnter={(e) => {
                    if (status !== 'loading') {
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 40px ${GOLD}77`;
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 24px ${GOLD}44`;
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                  }}
                >
                  {status === 'loading' ? (
                    <><Loader2 size={18} className="animate-spin" /> Processing…</>
                  ) : (
                    'Confirm My Reservation'
                  )}
                </button>
                <p className="text-center text-xs mt-2" style={{ color: DESC_COLOR }}>
                  ⚡ Instant confirmation via WhatsApp &amp; Email
                </p>
              </div>
            </form>
          )}
        </div>

        {/* ── RIGHT: Info Panel ── */}
        <div
          className="lg:w-80 xl:w-96 flex-shrink-0 p-8 flex flex-col gap-5"
          style={{
            background: 'linear-gradient(180deg, #162032 0%, #0F172A 100%)',
            borderLeft: `1px solid ${GOLD}22`,
          }}
        >
          {/* Hours */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'rgba(212,175,55,0.05)', border: `1px solid ${GOLD}22` }}
          >
            <p className="font-bold mb-3 flex items-center gap-2" style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}>
              <Clock size={15} style={{ color: GOLD }} /> Dining Hours
            </p>
            {infoHours.map((h) => (
              <div key={h.label} className="mb-3 last:mb-0">
                <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: GOLD + 'AA', letterSpacing: '0.1em' }}>{h.label}</p>
                {h.lines.map((l) => (
                  <p key={l} className="text-xs" style={{ color: DESC_COLOR }}>{l}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Location */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'rgba(212,175,55,0.05)', border: `1px solid ${GOLD}22` }}
          >
            <p className="font-bold mb-3 flex items-center gap-2" style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}>
              <MapPin size={15} style={{ color: GOLD }} /> Find Us
            </p>
            <p className="text-xs leading-relaxed mb-2" style={{ color: DESC_COLOR }}>
              The Salted Olive, Level 2,<br />
              DLF Emporio, Nelson Mandela Marg,<br />
              Vasant Kunj, New Delhi – 110070
            </p>
            <p className="text-xs" style={{ color: GOLD + 'AA' }}>📍 Opposite Vasant Kunj Metro</p>
          </div>

          {/* Contact */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'rgba(212,175,55,0.05)', border: `1px solid ${GOLD}22` }}
          >
            <p className="font-bold mb-3 flex items-center gap-2" style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}>
              <Phone size={15} style={{ color: GOLD }} /> Reach Us
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              <p className="text-xs" style={{ color: DESC_COLOR }}>📞 +91 11 4567 8900</p>
              <p className="text-xs" style={{ color: DESC_COLOR }}>💬 +91 98765 43210</p>
              <p className="text-xs" style={{ color: DESC_COLOR }}>✉️ reservations@thesaltedolive.in</p>
            </div>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
              style={{ background: '#25D366', color: '#fff', fontFamily: "'Playfair Display', serif" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Quick WhatsApp Booking
            </a>
          </div>

          {/* Policy */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'rgba(212,175,55,0.05)', border: `1px solid ${GOLD}22` }}
          >
            <p className="font-bold mb-3" style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}>
              📋 Good to Know
            </p>
            <ul className="flex flex-col gap-1.5">
              {[
                'Reservations held for 15 minutes',
                'Cancellation: 4 hours advance notice',
                'Large parties require 50% advance',
                'Dress code: Smart Casual to Formal',
                'Valet parking available',
              ].map((item) => (
                <li key={item} className="text-xs flex items-start gap-2" style={{ color: DESC_COLOR }}>
                  <span style={{ color: GOLD, flexShrink: 0 }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
