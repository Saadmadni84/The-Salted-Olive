import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

const GOLD = '#D4AF37';

interface Stat {
  icon: string;
  value: string;
  numericEnd: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { icon: '⭐', value: '5+', numericEnd: 5, suffix: '+', label: 'Years of Excellence' },
  { icon: '🪑', value: '120', numericEnd: 120, suffix: '', label: 'Seats Across 3 Spaces' },
  { icon: '🍽️', value: '47+', numericEnd: 47, suffix: '+', label: 'Signature Dishes' },
  { icon: '👥', value: '12,000+', numericEnd: 12000, suffix: '+', label: 'Happy Guests Served' },
  { icon: '🏆', value: '3', numericEnd: 3, suffix: '', label: "Times Delhi's Best Restaurant" },
];

function CountUp({ end, suffix, active }: { end: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, end]);

  const display = end >= 1000 ? count.toLocaleString('en-IN') : count.toString();

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      style={{
        background: '#1E293B',
        borderTop: `2px solid ${GOLD}`,
        borderBottom: `1px solid ${GOLD}22`,
      }}
      className="py-12"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' as const }}
              className="flex flex-col items-center justify-center text-center py-6 px-4 relative"
            >
              {/* Vertical divider (not on last) */}
              {i < stats.length - 1 && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
                  style={{ width: '1px', height: '60%', background: `${GOLD}33` }}
                />
              )}

              <span className="text-2xl mb-2">{stat.icon}</span>

              <p
                className="font-bold leading-none mb-1"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: GOLD,
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  textShadow: `0 0 20px ${GOLD}44`,
                }}
              >
                <CountUp end={stat.numericEnd} suffix={stat.suffix} active={inView} />
              </p>

              <p
                className="text-xs text-center leading-snug"
                style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '100px' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
