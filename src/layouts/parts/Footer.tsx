import { Link } from 'react-router-dom';

const GOLD = '#D4AF37';
const MUTED = '#94A3B8';
const FOOTER_BG = '#0A0F1A';
const DARKEST = '#060A12';

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/thesaltedolive.delhi',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/thesaltedolive',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Twitter/X',
    href: 'https://twitter.com/thesaltedolive',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@thesaltedolive',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/thesaltedolive',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    href: 'https://pinterest.com/thesaltedolive',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
];

const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Menu', href: '/#menu' },
  { label: 'About Us', href: '/about' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'Private Dining', href: '/reservations#private' },
  { label: 'Events & Celebrations', href: '/reservations#events' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Careers', href: '/contact#careers' },
  { label: 'Gift Cards', href: '#' },
  { label: 'Blog', href: '#' },
];

const infoLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Cancellation Policy', href: '#' },
  { label: 'Allergen Information', href: '#' },
  { label: 'Dress Code Guidelines', href: '#' },
  { label: 'Valet & Parking Info', href: '#' },
  { label: 'Accessibility', href: '#' },
  { label: 'FAQs', href: '#' },
  { label: 'Sitemap', href: '#' },
];

const paymentMethods = ['Visa', 'Mastercard', 'Amex', 'RuPay', 'UPI', 'Paytm', 'Apple Pay', 'Google Pay'];

function FooterLink({ href, label }: { href: string; label: string }) {
  const isExternal = href.startsWith('http');
  const isAnchor = href.startsWith('/#') || href.startsWith('#');

  const style: React.CSSProperties = { color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', transition: 'color 0.2s ease' };
  const handlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; },
    onMouseLeave: (e: React.MouseEvent<HTMLAnchorElement>) => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.55)'; },
  };

  if (isExternal) {
    return <a href={href} target="_blank" rel="noopener noreferrer" style={style} {...handlers}>{label}</a>;
  }
  if (isAnchor) {
    return <a href={href} style={style} {...handlers}>{label}</a>;
  }
  return <Link to={href} style={style} {...handlers}>{label}</Link>;
}

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: GOLD, letterSpacing: '0.2em' }}
      >
        {children}
      </p>
      <div className="mt-2 h-px w-8" style={{ background: GOLD }} />
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: FOOTER_BG, borderTop: `2px solid ${GOLD}` }}>

      {/* ── Main columns ── */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <ellipse cx="16" cy="16" rx="8" ry="13" fill={GOLD} opacity="0.9" />
                <ellipse cx="16" cy="16" rx="4" ry="8" fill={FOOTER_BG} opacity="0.6" />
                <circle cx="16" cy="9" r="2.5" fill={FOOTER_BG} />
                <path d="M16 4 C12 0, 6 3, 8 9" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: GOLD,
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                The Salted Olive
              </span>
            </div>
            <p
              className="mb-3 text-sm"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}
            >
              Where Italian Soul Meets Indian Spirit
            </p>
            <p className="text-xs leading-relaxed mb-6" style={{ color: MUTED }}>
              Delhi's premier Italian-Fusion fine dining destination. Crafted with passion since 2019.
            </p>

            {/* Social icons */}
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ border: `1px solid ${GOLD}55`, color: GOLD, background: 'transparent' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = GOLD;
                    (e.currentTarget as HTMLAnchorElement).style.color = '#0A0F1A';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                    (e.currentTarget as HTMLAnchorElement).style.color = GOLD;
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = `${GOLD}55`;
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explore */}
          <div>
            <ColTitle>Explore</ColTitle>
            <ul className="flex flex-col gap-2.5">
              {exploreLinks.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href} label={l.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Information */}
          <div>
            <ColTitle>Information</ColTitle>
            <ul className="flex flex-col gap-2.5">
              {infoLinks.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href} label={l.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact summary */}
          <div>
            <ColTitle>Reach Us</ColTitle>
            <div className="flex flex-col gap-3 text-sm" style={{ color: MUTED }}>
              <div className="flex items-start gap-2">
                <span style={{ color: GOLD, flexShrink: 0 }}>📍</span>
                <span>DLF Emporio, Level 2<br />Vasant Kunj, New Delhi</span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: GOLD }}>📞</span>
                <a href="tel:+911145678900" style={{ color: MUTED }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = MUTED; }}>+91 11 4567 8900</a>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: GOLD }}>📱</span>
                <a href="https://wa.me/919876543210" style={{ color: MUTED }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = MUTED; }}>+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: GOLD }}>✉️</span>
                <a href="mailto:hello@thesaltedolive.in" style={{ color: MUTED, fontSize: '0.8rem' }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = MUTED; }}>hello@thesaltedolive.in</a>
              </div>
              <div className="flex items-start gap-2">
                <span style={{ color: GOLD, flexShrink: 0 }}>⏰</span>
                <span>Lunch: 12 PM – 3:30 PM<br />Dinner: 7 PM – 11:30 PM</span>
              </div>

              {/* Quick action buttons */}
              <div className="flex gap-2 mt-2">
                <Link
                  to="/reservations"
                  className="flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all duration-200"
                  style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'transparent' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
                >
                  📅 Book Table
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2 rounded-lg text-xs font-bold transition-all duration-200"
                  style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'transparent' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = `${GOLD}18`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; }}
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Payment & trust badges ── */}
      <div
        className="py-5 px-4"
        style={{ borderTop: `1px solid ${GOLD}22`, borderBottom: `1px solid ${GOLD}22` }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Payment methods */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="text-xs px-2.5 py-1 rounded-md font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', color: MUTED, border: '1px solid rgba(255,255,255,0.1)' }}
              >
                {method}
              </span>
            ))}
          </div>

          {/* Trust certifications */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs" style={{ color: MUTED }}>
            <span className="flex items-center gap-1">🏆 FSSAI Licensed</span>
            <span className="flex items-center gap-1">🔒 SSL Secured</span>
            <span className="flex items-center gap-1">✅ GST Registered</span>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="py-4 px-4"
        style={{ background: DARKEST }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
          <span>© {year} The Salted Olive. All Rights Reserved.</span>
          <span>Crafted with <span style={{ color: '#EF4444' }}>❤️</span> in New Delhi</span>
          <span>Powered by GoDaddy Airo</span>
        </div>
      </div>
    </footer>
  );
}
