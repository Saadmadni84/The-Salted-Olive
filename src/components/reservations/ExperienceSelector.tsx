import { motion } from 'motion/react';
import { UtensilsCrossed, ChefHat, Wine } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const DESC_COLOR = '#94A3B8';

export type ExperienceType = 'regular' | 'chefs-table' | 'private';

interface ExperienceSelectorProps {
  selected: ExperienceType;
  onSelect: (type: ExperienceType) => void;
}

const experiences = [
  {
    id: 'regular' as ExperienceType,
    icon: UtensilsCrossed,
    emoji: '🍽️',
    label: 'Regular Dining',
    subtitle: 'The Classic Experience',
    description: 'À la carte dining in our elegant main restaurant',
    capacity: 'Up to 8 guests',
    availability: 'Lunch & Dinner daily',
    price: null,
    badge: null,
    filled: false,
  },
  {
    id: 'chefs-table' as ExperienceType,
    icon: ChefHat,
    emoji: '👨‍🍳',
    label: "Chef's Table",
    subtitle: 'The Ultimate Experience',
    description: '7-course tasting menu by Executive Chef Marco Rossi',
    capacity: '2–8 guests only',
    availability: 'Dinner only (Tue–Sun)',
    price: '₹8,500 per person',
    badge: 'MOST POPULAR',
    filled: true,
  },
  {
    id: 'private' as ExperienceType,
    icon: Wine,
    emoji: '🥂',
    label: 'Private Dining',
    subtitle: 'The Exclusive Experience',
    description: 'Your own private room for intimate celebrations',
    capacity: '10–40 guests',
    availability: 'By appointment',
    price: 'From ₹25,000 room rental',
    badge: null,
    filled: false,
  },
];

export default function ExperienceSelector({ selected, onSelect }: ExperienceSelectorProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 mb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' as const }}
        className="text-center mb-8"
      >
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: GOLD, letterSpacing: '0.25em' }}>
          Choose Your Experience
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: '#F8FAFC',
            fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
            fontWeight: 700,
          }}
        >
          How Would You Like to Dine?
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {experiences.map((exp, i) => {
          const isSelected = selected === exp.id;
          const Icon = exp.icon;
          return (
            <motion.button
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
              onClick={() => onSelect(exp.id)}
              className="relative text-left rounded-2xl p-6 transition-all duration-300 w-full"
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, #1a1200 0%, #1E293B 100%)`
                  : CARD_BG,
                border: `1.5px solid ${isSelected ? GOLD : GOLD + '33'}`,
                boxShadow: isSelected ? `0 0 30px ${GOLD}33, 0 8px 32px rgba(0,0,0,0.4)` : '0 4px 16px rgba(0,0,0,0.3)',
                cursor: 'pointer',
              }}
            >
              {/* Badge */}
              {exp.badge && (
                <span
                  className="absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: '#7C3AED', color: '#fff', letterSpacing: '0.05em' }}
                >
                  {exp.badge}
                </span>
              )}

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: isSelected ? `${GOLD}22` : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${isSelected ? GOLD + '55' : 'rgba(255,255,255,0.1)'}`,
                }}
              >
                <Icon size={22} style={{ color: GOLD }} strokeWidth={1.5} />
              </div>

              <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: GOLD, letterSpacing: '0.15em' }}>
                {exp.label}
              </p>
              <h3
                className="font-bold mb-2"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#F8FAFC',
                  fontSize: '1.15rem',
                }}
              >
                {exp.subtitle}
              </h3>
              <p className="text-sm mb-4 leading-relaxed" style={{ color: DESC_COLOR }}>
                {exp.description}
              </p>

              <div className="flex flex-col gap-1 mb-5">
                <p className="text-xs" style={{ color: DESC_COLOR }}>
                  <span style={{ color: GOLD }}>👥</span> {exp.capacity}
                </p>
                <p className="text-xs" style={{ color: DESC_COLOR }}>
                  <span style={{ color: GOLD }}>🕐</span> {exp.availability}
                </p>
                {exp.price && (
                  <p className="text-sm font-bold mt-1" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
                    {exp.price}
                  </p>
                )}
              </div>

              <div
                className="w-full py-2.5 rounded-xl text-sm font-bold text-center transition-all duration-200"
                style={{
                  background: exp.filled || isSelected ? GOLD : 'transparent',
                  color: exp.filled || isSelected ? '#0F172A' : GOLD,
                  border: `1px solid ${GOLD}`,
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {isSelected ? '✓ Selected' : 'Select This Experience'}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
