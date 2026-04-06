import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GOLD = '#D4AF37';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#menu', label: 'Menu' },
  { href: '/about', label: 'Our Story' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href.split('#')[0]) && href.split('#')[0] !== '/';
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,15,26,0.97)' : 'rgba(15,23,42,0.88)',
          backdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${scrolled ? GOLD + '55' : GOLD + '28'}`,
          boxShadow: scrolled ? `0 4px 32px rgba(0,0,0,0.5)` : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex h-[68px] items-center justify-between">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="transition-transform duration-300 group-hover:scale-110">
                <ellipse cx="16" cy="17" rx="7" ry="12" fill={GOLD} opacity="0.92" />
                <ellipse cx="16" cy="17" rx="3.5" ry="7" fill="#0A0F1A" opacity="0.55" />
                <circle cx="16" cy="10" r="2.2" fill="#0A0F1A" />
                <path d="M16 5 C12 1, 6 4, 8 10" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" fill="none" />
              </svg>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: GOLD,
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}
              >
                The Salted Olive
              </span>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="relative text-sm font-medium transition-colors duration-200 py-1"
                    style={{
                      color: active ? GOLD : 'rgba(255,255,255,0.72)',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.05rem',
                      letterSpacing: '0.06em',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = GOLD; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = active ? GOLD : 'rgba(255,255,255,0.72)'; }}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute -bottom-0.5 left-0 right-0 h-px"
                        style={{ background: `linear-gradient(to right, transparent, ${GOLD}, transparent)` }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* ── Desktop CTA ── */}
            <Link
              to="/reservations"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
              style={{
                border: `1.5px solid ${GOLD}`,
                color: GOLD,
                background: 'transparent',
                fontFamily: "'Playfair Display', serif",
                letterSpacing: '0.04em',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = GOLD;
                (e.currentTarget as HTMLAnchorElement).style.color = '#0A0F1A';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 24px ${GOLD}44`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.color = GOLD;
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
              }}
            >
              📅 Reserve a Table
            </Link>

            {/* ── Mobile hamburger ── */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-200"
              style={{
                color: GOLD,
                border: `1px solid ${GOLD}44`,
                background: open ? `${GOLD}18` : 'transparent',
              }}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Full-screen mobile menu overlay ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ background: 'rgba(8,14,26,0.98)', backdropFilter: 'blur(20px)' }}
          >
            {/* Ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(ellipse 60% 50% at 50% 40%, ${GOLD}08 0%, transparent 70%)` }}
            />

            {/* Header row inside overlay */}
            <div
              className="flex items-center justify-between px-4 h-[68px] flex-shrink-0"
              style={{ borderBottom: `1px solid ${GOLD}22` }}
            >
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                  <ellipse cx="16" cy="17" rx="7" ry="12" fill={GOLD} opacity="0.92" />
                  <ellipse cx="16" cy="17" rx="3.5" ry="7" fill="#0A0F1A" opacity="0.55" />
                  <circle cx="16" cy="10" r="2.2" fill="#0A0F1A" />
                  <path d="M16 5 C12 1, 6 4, 8 10" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" fill="none" />
                </svg>
                <span style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: '1.2rem', fontWeight: 700 }}>
                  The Salted Olive
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="w-11 h-11 flex items-center justify-center rounded-xl"
                style={{ color: GOLD, border: `1px solid ${GOLD}44` }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="relative flex-1 flex flex-col items-center justify-center gap-2 px-6">
              {[...navItems, { href: '/reservations', label: 'Reservations' }].map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    onClick={() => setOpen(false)}
                    className="w-full text-center py-4 rounded-2xl transition-all duration-200"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: active ? GOLD : 'rgba(255,255,255,0.82)',
                      background: active ? `${GOLD}12` : 'transparent',
                      border: active ? `1px solid ${GOLD}33` : '1px solid transparent',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {item.label}
                  </motion.a>
                );
              })}

              {/* Book CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.42 }}
                className="w-full mt-4"
              >
                <Link
                  to="/reservations"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center py-4 rounded-2xl font-bold text-lg transition-all duration-200"
                  style={{
                    background: `linear-gradient(135deg, ${GOLD}, #B8962E)`,
                    color: '#0A0F1A',
                    fontFamily: "'Playfair Display', serif",
                    boxShadow: `0 0 30px ${GOLD}44`,
                  }}
                >
                  📅 Book a Table
                </Link>
              </motion.div>
            </nav>

            {/* Footer strip */}
            <div
              className="flex items-center justify-center gap-6 py-5 flex-shrink-0"
              style={{ borderTop: `1px solid ${GOLD}22` }}
            >
              <a href="tel:+911145678900" className="text-xs font-semibold" style={{ color: MUTED }}>
                📞 +91 11 4567 8900
              </a>
              <span style={{ color: `${GOLD}33` }}>|</span>
              <a href="https://wa.me/919876543210" className="text-xs font-semibold" style={{ color: '#25D366' }}>
                💬 WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const MUTED = '#94A3B8';
