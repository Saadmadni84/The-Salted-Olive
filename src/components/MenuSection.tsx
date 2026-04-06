import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Star } from 'lucide-react';

const GOLD = '#D4AF37';
const CARD_BG = '#1E293B';
const SECTION_BG = '#0F172A';
const TAG_PURPLE = '#7C3AED';
const DESC_COLOR = '#94A3B8';

type Tag = 'Italian' | 'Fusion' | 'Chef Special' | 'Signature';

interface MenuItem {
  name: string;
  tag: Tag;
  description: string;
  price: string;
  image: string;
}

interface Category {
  id: string;
  emoji: string;
  label: string;
  items: MenuItem[];
}

const TAG_COLORS: Record<Tag, string> = {
  Italian: '#7C3AED',
  Fusion: '#0F766E',
  'Chef Special': '#B45309',
  Signature: '#9D174D',
};

const categories: Category[] = [
  {
    id: 'pasta',
    emoji: '🍝',
    label: 'Pasta & Risotto',
    items: [
      {
        name: 'Truffle Mushroom Risotto',
        tag: 'Chef Special',
        description: 'Aged Arborio rice, wild porcini, black truffle oil, parmesan snow',
        price: '₹1,850',
        image: '/airo-assets/images/menu/truffle-pappardelle',
      },
      {
        name: 'Burrata Pasta Pomodoro',
        tag: 'Italian',
        description: 'San Marzano tomatoes, fresh burrata, basil oil, house-made pappardelle',
        price: '₹1,450',
        image: '/airo-assets/images/menu/lamb-ragu-tagliatelle',
      },
      {
        name: 'Saffron Lobster Risotto',
        tag: 'Fusion',
        description: 'Boston lobster, Kashmiri saffron, white wine, mascarpone finish',
        price: '₹2,800',
        image: '/airo-assets/images/menu/lobster-bisque-risotto',
      },
      {
        name: 'Spiced Lamb Ragu Tagliatelle',
        tag: 'Fusion',
        description: 'Slow-braised lamb, Indian spice bouquet, fresh herbs, aged pecorino',
        price: '₹1,950',
        image: '/airo-assets/images/menu/saffron-risotto',
      },
    ],
  },
  {
    id: 'pizza',
    emoji: '🍕',
    label: 'Wood-Fired Pizzas',
    items: [
      {
        name: "Nduja & Burrata Pizza",
        tag: 'Italian',
        description: 'Spicy Calabrian sausage, fresh burrata, wild rocket, chili honey',
        price: '₹1,650',
        image: '/airo-assets/images/menu/burrata-margherita',
      },
      {
        name: 'Tandoori Paneer Pizza',
        tag: 'Fusion',
        description: 'Smoked tandoori paneer, makhani base, pickled onion, mint chutney drizzle',
        price: '₹1,350',
        image: '/airo-assets/images/menu/tandoori-paneer-pizza',
      },
      {
        name: 'Truffle & Fig Pizza',
        tag: 'Chef Special',
        description: 'Black truffle paste, fresh figs, gorgonzola, candied walnuts, honey',
        price: '₹1,750',
        image: '/airo-assets/images/menu/truffle-funghi',
      },
      {
        name: 'Prawn Arrabbiata Pizza',
        tag: 'Italian',
        description: 'Tiger prawns, spicy tomato, capers, lemon zest, fresh parsley',
        price: '₹1,850',
        image: '/airo-assets/images/menu/prosciutto-fichi',
      },
    ],
  },
  {
    id: 'mains',
    emoji: '🥩',
    label: 'Prime Mains',
    items: [
      {
        name: '45-Day Dry Aged Ribeye',
        tag: 'Chef Special',
        description: 'Australian wagyu, truffle butter, rosemary jus, pommes puree',
        price: '₹4,500',
        image: '/airo-assets/images/menu/wagyu-tenderloin',
      },
      {
        name: 'Branzino al Forno',
        tag: 'Italian',
        description: 'Mediterranean sea bass, lemon caper butter, saffron potatoes, herb oil',
        price: '₹2,950',
        image: '/airo-assets/images/menu/branzino-al-forno',
      },
      {
        name: 'Lamb Chops Scottadito',
        tag: 'Fusion',
        description: 'French trimmed lamb, salsa verde, Indian spice crust, pomegranate',
        price: '₹3,200',
        image: '/airo-assets/images/menu/lamb-rack-milanese',
      },
      {
        name: 'Butter Chicken Osso Buco',
        tag: 'Fusion',
        description: 'Slow-braised veal shank in butter chicken sauce, saffron risotto cake',
        price: '₹2,800',
        image: '/airo-assets/images/menu/butter-chicken-osso-buco',
      },
    ],
  },
  {
    id: 'fusion',
    emoji: '🫕',
    label: 'Fusion Specials',
    items: [
      {
        name: 'Dal Makhani Arancini',
        tag: 'Fusion',
        description: 'Crispy risotto balls, slow-cooked dal makhani center, smoked tomato dip',
        price: '₹850',
        image: '/airo-assets/images/menu/dal-makhani-gnocchi',
      },
      {
        name: 'Butter Chicken Lasagna',
        tag: 'Fusion',
        description: 'Classic lasagna layered with tandoori chicken, makhani béchamel, smoked cheese',
        price: '₹1,650',
        image: '/airo-assets/images/menu/tikka-arancini',
      },
      {
        name: 'Masala Osso Buco',
        tag: 'Fusion',
        description: 'Braised veal shank, Indian spice gremolata, saffron risotto, crispy naan',
        price: '₹3,400',
        image: '/airo-assets/images/menu/masala-crab-linguine',
      },
      {
        name: 'Keema Bolognese',
        tag: 'Fusion',
        description: 'Spiced minced lamb, tomato-masala base, fresh pappardelle, aged cheese',
        price: '₹1,750',
        image: '/airo-assets/images/menu/keema-bolognese',
      },
    ],
  },
  {
    id: 'starters',
    emoji: '🥗',
    label: 'Starters & Salads',
    items: [
      {
        name: 'Vitello Tonnato',
        tag: 'Italian',
        description: 'Thinly sliced veal, tuna mayo, capers, micro herbs, crispy capers',
        price: '₹1,250',
        image: '/airo-assets/images/menu/vitello-tonnato',
      },
      {
        name: 'Burrata e Pomodoro',
        tag: 'Italian',
        description: 'Fresh burrata, heirloom tomatoes, basil oil, aged balsamic',
        price: '₹1,150',
        image: '/airo-assets/images/menu/burrata-caprese',
      },
      {
        name: 'Tandoori Octopus',
        tag: 'Fusion',
        description: 'Chargrilled octopus, spiced yogurt marinade, pickled cucumber, mint oil',
        price: '₹1,450',
        image: '/airo-assets/images/menu/chaat-bruschetta',
      },
      {
        name: 'Panzanella Salad',
        tag: 'Italian',
        description: 'Tuscan bread salad, heirloom tomatoes, cucumber, red onion, basil',
        price: '₹900',
        image: '/airo-assets/images/menu/panzanella-salad',
      },
    ],
  },
  {
    id: 'desserts',
    emoji: '🍮',
    label: 'Desserts',
    items: [
      {
        name: 'Tiramisu Classico',
        tag: 'Italian',
        description: 'Savoiardi, mascarpone, espresso, dark cocoa, amaretto',
        price: '₹750',
        image: '/airo-assets/images/menu/tiramisu-classico',
      },
      {
        name: 'Gulab Jamun Panna Cotta',
        tag: 'Fusion',
        description: 'Vanilla panna cotta, warm gulab jamun, cardamom syrup, pistachio',
        price: '₹850',
        image: '/airo-assets/images/menu/gulab-jamun-panna-cotta',
      },
      {
        name: 'Dark Chocolate Fondant',
        tag: 'Chef Special',
        description: '72% Valrhona chocolate, salted caramel, vanilla gelato, gold leaf',
        price: '₹950',
        image: '/airo-assets/images/menu/chocolate-fondant',
      },
      {
        name: 'Cannoli Siciliani',
        tag: 'Italian',
        description: 'Crispy shells, ricotta cream, candied orange, dark chocolate chips',
        price: '₹700',
        image: '/airo-assets/images/menu/cannoli-siciliani',
      },
    ],
  },
  {
    id: 'drinks',
    emoji: '🍷',
    label: 'Wine & Cocktails',
    items: [
      {
        name: 'Olive Negroni (Signature)',
        tag: 'Signature',
        description: 'Gin, Campari, vermouth, olive brine, smoked rosemary',
        price: '₹1,200',
        image: '/airo-assets/images/menu/negroni-masala',
      },
      {
        name: 'Saffron Spritz',
        tag: 'Fusion',
        description: 'Prosecco, Aperol, Kashmiri saffron syrup, orange, gold dust rim',
        price: '₹1,100',
        image: '/airo-assets/images/menu/aperol-spritz',
      },
      {
        name: 'Barolo 2018 (Glass)',
        tag: 'Italian',
        description: 'Piedmont, Italy — Bold tannins, dark cherry, leather, tobacco notes',
        price: '₹1,800',
        image: '/airo-assets/images/menu/barolo-chinato',
      },
      {
        name: 'Chai Espresso Martini',
        tag: 'Fusion',
        description: 'Vodka, espresso, masala chai syrup, coffee liqueur',
        price: '₹850',
        image: '/airo-assets/images/menu/chai-espresso-martini',
      },
    ],
  },
];

const marqueeItems = [
  '🌿 All pasta freshly made in-house daily',
  '🔥 Wood-fired oven imported from Naples, Italy',
  '⭐ Ingredients sourced from certified farms',
  '🫒 Extra virgin olive oil from Puglia',
  '🌿 All pasta freshly made in-house daily',
  '🔥 Wood-fired oven imported from Naples, Italy',
  '⭐ Ingredients sourced from certified farms',
  '🫒 Extra virgin olive oil from Puglia',
];

function TagBadge({ tag }: { tag: Tag }) {
  const color = TAG_COLORS[tag] ?? TAG_PURPLE;
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}
    >
      {tag}
    </span>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div
      className="menu-card-hover rounded-2xl overflow-hidden flex flex-col group"
      style={{
        background: CARD_BG,
        border: `1px solid ${GOLD}2E`,
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: '190px' }}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ filter: 'brightness(0.88) saturate(1.1)' }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(30,41,59,0.92) 100%)' }}
        />
        {/* Tag badge overlaid on image */}
        <div className="absolute top-3 left-3">
          <TagBadge tag={item.tag} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2.5">
        <h3
          className="text-white font-bold leading-snug"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}
        >
          {item.name}
        </h3>

        <p className="text-sm leading-relaxed line-clamp-2 flex-1" style={{ color: DESC_COLOR, fontSize: '0.82rem' }}>
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2.5" style={{ borderTop: `1px solid ${GOLD}18` }}>
          <span className="font-bold" style={{ color: GOLD, fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}>
            {item.price}
          </span>
          <button
            className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{ border: `1px solid ${GOLD}88`, color: GOLD, background: 'transparent', letterSpacing: '0.04em' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = GOLD;
              (e.currentTarget as HTMLButtonElement).style.color = '#0F172A';
              (e.currentTarget as HTMLButtonElement).style.borderColor = GOLD;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = GOLD;
              (e.currentTarget as HTMLButtonElement).style.borderColor = `${GOLD}88`;
            }}
          >
            Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('pasta');

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <section style={{ background: SECTION_BG }} className="py-24">
      {/* ── Section Header ── */}
      <div className="text-center mb-14 px-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="text-xs font-bold tracking-widest uppercase mb-4"
          style={{ color: GOLD, letterSpacing: '0.3em' }}
        >
          ✦ Our Signatures ✦
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          style={{
            fontFamily: "'Playfair Display', serif",
            color: GOLD,
            fontSize: 'clamp(2.4rem, 5vw, 3.75rem)',
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          A Curated Menu
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' as const }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: 'rgba(255,255,255,0.75)',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            marginTop: '0.5rem',
          }}
        >
          A Curated Journey Through Italian Soul &amp; Indian Spirit
        </motion.p>

        {/* Decorative olive branch divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' as const }}
          className="flex items-center justify-center gap-3 mt-6"
        >
          <div style={{ height: '1px', width: '80px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
          <svg width="48" height="24" viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 12 C20 6, 10 4, 4 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            <path d="M24 12 C28 6, 38 4, 44 8" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            <ellipse cx="14" cy="7" rx="4" ry="2.5" transform="rotate(-30 14 7)" fill={GOLD} opacity="0.7"/>
            <ellipse cx="34" cy="7" rx="4" ry="2.5" transform="rotate(30 34 7)" fill={GOLD} opacity="0.7"/>
            <ellipse cx="9" cy="10" rx="3" ry="2" transform="rotate(-20 9 10)" fill={GOLD} opacity="0.5"/>
            <ellipse cx="39" cy="10" rx="3" ry="2" transform="rotate(20 39 10)" fill={GOLD} opacity="0.5"/>
            <circle cx="24" cy="12" r="2.5" fill={GOLD}/>
          </svg>
          <div style={{ height: '1px', width: '80px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
        </motion.div>
      </div>

      {/* ── Category Tabs ── */}
      <div className="px-4 mb-10">
        <div
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 max-w-6xl mx-auto"
          style={{ justifyContent: 'center', flexWrap: 'nowrap' }}
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-250 whitespace-nowrap"
                style={{
                  background: isActive ? GOLD : 'transparent',
                  color: isActive ? '#0F172A' : '#FFFFFF',
                  border: `1px solid ${isActive ? GOLD : GOLD + '66'}`,
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Menu Cards Grid ── */}
      <div className="max-w-7xl mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeOut' as const }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          >
            {activeCategory.items.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Marquee Banner ── */}
      <div
        className="mt-16 overflow-hidden py-4"
        style={{
          background: '#162032',
          borderTop: `1px solid ${GOLD}33`,
          borderBottom: `1px solid ${GOLD}33`,
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              className="mx-8 text-sm font-semibold tracking-widest uppercase"
              style={{ color: GOLD, fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem' }}
            >
              {item}
              <span className="mx-8 opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Chef's Table Callout ── */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          className="rounded-2xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #1a1200 0%, #1E293B 40%, #0F172A 100%)',
            border: `1px solid ${GOLD}55`,
          }}
        >
          {/* Gold shimmer overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 80% 50%, ${GOLD}0D 0%, transparent 60%)`,
            }}
          />

          <div className="relative flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
            {/* Left content */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                <Star size={16} style={{ color: GOLD }} fill={GOLD} />
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: GOLD }}>
                  Exclusive Experience
                </span>
                <Star size={16} style={{ color: GOLD }} fill={GOLD} />
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                Chef's Tasting Menu
                <br />
                <span style={{ color: GOLD }}>7 Course Experience</span>
              </h3>

              <p
                className="mt-4 leading-relaxed max-w-lg"
                style={{
                  color: DESC_COLOR,
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.05rem',
                  fontStyle: 'italic',
                }}
              >
                Let Executive Chef Marco Rossi take you on a curated journey through our finest
                Italian-Fusion creations. Paired with sommelier-selected wines.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <div>
                  <p className="text-2xl font-bold" style={{ color: GOLD, fontFamily: "'Playfair Display', serif" }}>
                    ₹8,500 <span className="text-base font-normal">per person</span>
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: DESC_COLOR }}>Minimum 2 guests · Advance reservation required</p>
                </div>

                <button
                  className="px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-200"
                  style={{
                    background: GOLD,
                    color: '#0F172A',
                    fontFamily: "'Playfair Display', serif",
                    boxShadow: `0 0 20px ${GOLD}44`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 35px ${GOLD}88`;
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 20px ${GOLD}44`;
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                  }}
                >
                  Reserve Chef's Table
                </button>
              </div>
            </div>

            {/* Right icon */}
            <div
              className="hidden md:flex items-center justify-center rounded-full flex-shrink-0"
              style={{
                width: '160px',
                height: '160px',
                background: `radial-gradient(circle, ${GOLD}22 0%, transparent 70%)`,
                border: `1px solid ${GOLD}33`,
              }}
            >
              <div className="flex flex-col items-center gap-2">
                <ChefHat size={56} style={{ color: GOLD }} strokeWidth={1.2} />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} style={{ color: GOLD }} fill={GOLD} />
                  ))}
                </div>
                <span className="text-xs tracking-widest uppercase" style={{ color: GOLD, fontFamily: "'Cormorant Garamond', serif" }}>
                  Michelin
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
