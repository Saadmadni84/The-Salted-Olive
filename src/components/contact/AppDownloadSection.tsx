import { motion } from 'motion/react';
import { CheckCircle, Smartphone } from 'lucide-react';

const GOLD = '#D4AF37';
const MUTED = '#94A3B8';

const features = [
  'Order signature dishes for delivery',
  'Earn loyalty points on every order',
  'Instant table reservations',
  'Exclusive app-only menu items',
  'Track your order in real-time',
  'Save your favorites',
];

export default function AppDownloadSection() {
  return (
    <section style={{ background: '#0F172A' }} className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: 'easeOut' as const }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: GOLD, letterSpacing: '0.3em' }}>
              Order From Home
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
              The Salted Olive<br />At Your Doorstep
            </h2>
            <p
              className="mt-4 max-w-md"
              style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1rem', lineHeight: 1.7 }}
            >
              Download our app for exclusive delivery-only dishes, loyalty rewards,
              and seamless table reservations
            </p>

            {/* Features */}
            <ul className="mt-7 flex flex-col gap-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm" style={{ color: '#F8FAFC' }}>
                  <CheckCircle size={16} style={{ color: GOLD, flexShrink: 0 }} />
                  {f}
                </li>
              ))}
            </ul>

            {/* Store buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-200"
                style={{
                  background: '#000',
                  border: `1px solid ${GOLD}44`,
                  minWidth: '160px',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = GOLD;
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 20px ${GOLD}22`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = `${GOLD}44`;
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                }}
              >
                <svg width="20" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div>
                  <p className="text-xs" style={{ color: MUTED }}>Download on the</p>
                  <p className="font-bold text-sm text-white">App Store</p>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-200"
                style={{
                  background: '#000',
                  border: `1px solid ${GOLD}44`,
                  minWidth: '160px',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = GOLD;
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 20px ${GOLD}22`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = `${GOLD}44`;
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                }}
              >
                <svg width="20" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M3.18 23.76c.37.2.8.2 1.18 0L14.5 12 4.36.24C3.98.04 3.55.04 3.18.24 2.46.64 2 1.4 2 2.22v19.56c0 .82.46 1.58 1.18 1.98z" fill="#EA4335" />
                  <path d="M20.82 10.26l-3.1-1.77L14.5 12l3.22 3.51 3.1-1.77c.9-.51.9-1.97 0-2.48z" fill="#FBBC04" />
                  <path d="M4.36 23.76L14.5 12 17.72 15.51 5.54 23.76c-.37.21-.8.21-1.18 0z" fill="#34A853" />
                  <path d="M4.36.24L17.72 8.49 14.5 12 4.36.24z" fill="#4285F4" />
                </svg>
                <div>
                  <p className="text-xs" style={{ color: MUTED }}>Get it on</p>
                  <p className="font-bold text-sm text-white">Google Play</p>
                </div>
              </a>
            </div>

            <p className="mt-4 text-xs" style={{ color: MUTED }}>
              4.8 ⭐ Rating &nbsp;|&nbsp; 10,000+ Downloads
            </p>
          </motion.div>

          {/* RIGHT: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: 'easeOut' as const }}
            className="flex justify-center items-center"
          >
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-[40px] blur-3xl"
                style={{ background: `${GOLD}18`, transform: 'scale(1.15)' }}
              />

              {/* Phone frame */}
              <div
                className="relative rounded-[40px] overflow-hidden"
                style={{
                  width: '260px',
                  height: '520px',
                  background: '#0A0F1A',
                  border: `2px solid ${GOLD}66`,
                  boxShadow: `0 0 60px ${GOLD}22, 0 40px 80px rgba(0,0,0,0.7)`,
                  transform: 'perspective(800px) rotateY(-8deg) rotateX(3deg)',
                }}
              >
                {/* Notch */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-10"
                  style={{
                    width: '100px',
                    height: '28px',
                    background: '#0A0F1A',
                    borderRadius: '0 0 20px 20px',
                    border: `1px solid ${GOLD}33`,
                  }}
                />

                {/* Screen content */}
                <div className="w-full h-full flex flex-col" style={{ paddingTop: '36px' }}>
                  {/* App header */}
                  <div
                    className="px-5 py-3 flex items-center justify-between"
                    style={{ borderBottom: `1px solid ${GOLD}22` }}
                  >
                    <span style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontSize: '0.85rem', fontWeight: 700 }}>
                      The Salted Olive
                    </span>
                    <Smartphone size={14} style={{ color: GOLD }} />
                  </div>

                  {/* Featured dish card */}
                  <div className="mx-3 mt-3 rounded-2xl overflow-hidden" style={{ border: `1px solid ${GOLD}33` }}>
                    <img
                      src="/airo-assets/images/gallery/truffle-risotto"
                      alt="Featured dish"
                      className="w-full object-cover"
                      style={{ height: '130px', filter: 'brightness(0.85)' }}
                    />
                    <div className="p-3" style={{ background: '#1E293B' }}>
                      <p style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '0.8rem', fontWeight: 600 }}>
                        Truffle Mushroom Risotto
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        <span style={{ color: '#94A3B8', fontSize: '0.7rem' }}>Chef's Special</span>
                        <span style={{ color: GOLD, fontSize: '0.8rem', fontWeight: 700 }}>₹1,850</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="grid grid-cols-2 gap-2 mx-3 mt-3">
                    {['Order Now', 'Reserve Table', 'My Points', 'Offers'].map((label) => (
                      <div
                        key={label}
                        className="rounded-xl py-2.5 text-center text-xs font-bold"
                        style={{ background: '#1E293B', color: GOLD, border: `1px solid ${GOLD}33` }}
                      >
                        {label}
                      </div>
                    ))}
                  </div>

                  {/* Loyalty bar */}
                  <div className="mx-3 mt-3 rounded-xl p-3" style={{ background: '#1E293B', border: `1px solid ${GOLD}22` }}>
                    <div className="flex justify-between mb-1.5">
                      <span style={{ color: '#94A3B8', fontSize: '0.65rem' }}>Loyalty Points</span>
                      <span style={{ color: GOLD, fontSize: '0.65rem', fontWeight: 700 }}>2,450 pts</span>
                    </div>
                    <div className="rounded-full overflow-hidden" style={{ height: '4px', background: 'rgba(255,255,255,0.1)' }}>
                      <div className="h-full rounded-full" style={{ width: '65%', background: `linear-gradient(to right, ${GOLD}, #B8962E)` }} />
                    </div>
                    <p style={{ color: '#94A3B8', fontSize: '0.6rem', marginTop: '4px' }}>550 pts to Gold Status</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
