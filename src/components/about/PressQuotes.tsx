import { motion } from 'motion/react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const SECTION_BG = '#080E1A';

const quotes = [
  {
    text: 'The Salted Olive is not just a restaurant — it is Delhi\'s most ambitious culinary statement. Chef Marco\'s truffle risotto alone is worth the flight to India.',
    author: 'Condé Nast Traveller',
    year: '2023',
    color: '#C9A227',
  },
  {
    text: 'A rare feat of culinary diplomacy. The Salted Olive makes Italian and Indian cuisine feel like they were always meant to be together.',
    author: 'The Hindu — Food & Culture',
    year: '2023',
    color: '#E05252',
  },
  {
    text: 'Five stars is not enough. The Butter Chicken Lasagna should be declared a national treasure.',
    author: 'Zomato Blog — Elite Reviews',
    year: '2023',
    color: '#E23744',
  },
];

export default function PressQuotes() {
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
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: GOLD, letterSpacing: '0.25em' }}>
            Press &amp; Media
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            What The World Says
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: GOLD }} />
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Quote cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <motion.div
              key={q.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' as const }}
              whileHover={{ scale: 1.025, boxShadow: `0 0 30px ${GOLD}18, 0 20px 40px rgba(0,0,0,0.5)` }}
              className="rounded-2xl p-7 flex flex-col relative overflow-hidden"
              style={{
                background: CARD_BG,
                border: `1px solid ${GOLD}33`,
                borderLeft: `4px solid ${GOLD}`,
                backdropFilter: 'blur(8px)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* Large opening quote mark */}
              <span
                className="absolute top-3 right-5 select-none pointer-events-none"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '6rem',
                  color: `${GOLD}18`,
                  lineHeight: 1,
                  fontWeight: 700,
                }}
                aria-hidden="true"
              >
                "
              </span>

              {/* Opening quote */}
              <span
                className="text-4xl leading-none mb-4 block"
                style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                aria-hidden="true"
              >
                "
              </span>

              <p
                className="flex-1 leading-relaxed mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: '#F8FAFC',
                  fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.75,
                }}
              >
                {q.text}
              </p>

              {/* Author */}
              <div style={{ borderTop: `1px solid ${GOLD}22` }} className="pt-4">
                <p className="font-bold text-sm" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
                  — {q.author}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {q.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
