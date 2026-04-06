import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#0F172A';
const SECTION_BG = '#1E293B';

interface Platform {
  name: string;
  rating?: string;
  outOf?: string;
  reviews?: string;
  followers?: string;
  fillPct: number;
  tag?: string;
  link: string;
  linkLabel: string;
  iconBg: string;
  iconText: string;
  iconColor: string;
  extra?: string;
}

const platforms: Platform[] = [
  {
    name: 'Google',
    rating: '4.9',
    outOf: '/ 5.0',
    reviews: '1,200+ Reviews',
    fillPct: 98,
    link: '#',
    linkLabel: 'View on Google',
    iconBg: '#fff',
    iconText: 'G',
    iconColor: '#4285F4',
  },
  {
    name: 'Zomato',
    rating: '4.8',
    outOf: '/ 5.0',
    reviews: '2,500+ Reviews',
    fillPct: 96,
    tag: 'Gold Partner Restaurant',
    link: '#',
    linkLabel: 'View on Zomato',
    iconBg: '#E23744',
    iconText: 'Z',
    iconColor: '#fff',
  },
  {
    name: 'TripAdvisor',
    rating: '4.9',
    outOf: '/ 5.0',
    reviews: '800+ Reviews',
    fillPct: 98,
    tag: 'Certificate of Excellence',
    link: '#',
    linkLabel: 'View on TripAdvisor',
    iconBg: '#34E0A1',
    iconText: 'TA',
    iconColor: '#fff',
  },
  {
    name: 'Instagram',
    followers: '52K+ Followers',
    fillPct: 100,
    tag: '📸 Most Instagrammed Restaurant in Delhi',
    link: 'https://instagram.com/thesaltedolive.delhi',
    linkLabel: 'Follow Us',
    iconBg: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',
    iconText: '✦',
    iconColor: '#fff',
    extra: 'instagram',
  },
];

function StarBar({ pct, delay }: { pct: number; delay: number }) {
  return (
    <div className="w-full rounded-full overflow-hidden" style={{ height: '6px', background: 'rgba(255,255,255,0.1)' }}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: 'easeOut' as const }}
        className="h-full rounded-full"
        style={{ background: `linear-gradient(to right, ${GOLD}, #B8962E)` }}
      />
    </div>
  );
}

export default function RatingsBar() {
  return (
    <section style={{ background: SECTION_BG }} className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-center mb-14"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#F8FAFC',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            Trusted Across{' '}
            <span
              style={{
                color: GOLD,
                textDecoration: 'underline',
                textDecorationColor: `${GOLD}66`,
                textUnderlineOffset: '6px',
              }}
            >
              Every Platform
            </span>
          </h2>
        </motion.div>

        {/* Platform cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {platforms.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
              whileHover={{ y: -6, boxShadow: `0 0 30px ${GOLD}18, 0 20px 40px rgba(0,0,0,0.5)` }}
              className="rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
              style={{
                background: CARD_BG,
                borderTop: `3px solid ${GOLD}`,
                border: `1px solid ${GOLD}33`,
                borderTopWidth: '3px',
                borderTopColor: GOLD,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* Icon + name */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{
                    background: p.iconBg,
                    color: p.iconColor,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  }}
                >
                  {p.iconText}
                </div>
                <p className="font-bold text-base" style={{ color: '#F8FAFC', fontFamily: "'Playfair Display', serif" }}>
                  {p.name}
                </p>
              </div>

              {/* Rating or followers */}
              {p.rating ? (
                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        color: GOLD,
                        fontSize: '2.25rem',
                        fontWeight: 700,
                        lineHeight: 1,
                      }}
                    >
                      {p.rating}
                    </span>
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                      {p.outOf}
                    </span>
                  </div>
                  <StarBar pct={p.fillPct} delay={i * 0.1 + 0.3} />
                  <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {p.reviews}
                  </p>
                </div>
              ) : (
                <div>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: GOLD,
                      fontSize: '1.75rem',
                      fontWeight: 700,
                    }}
                  >
                    {p.followers}
                  </p>
                </div>
              )}

              {/* Tag */}
              {p.tag && (
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-semibold self-start"
                  style={{ background: `${GOLD}18`, color: GOLD, border: `1px solid ${GOLD}44` }}
                >
                  {p.tag}
                </span>
              )}

              {/* Link */}
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold mt-auto transition-all duration-200"
                style={{ color: GOLD }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.75'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
              >
                {p.linkLabel}
                <ExternalLink size={11} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
