import { motion } from 'motion/react';
import { Heart, MessageCircle, Instagram } from 'lucide-react';

const GOLD = '#D4AF37';

interface InstaPost {
  slot: string;
  likes: string;
  comments: string;
  alt: string;
}

const posts: InstaPost[] = [
  { slot: 'gallery/truffle-risotto',       likes: '2.4K', comments: '87',  alt: 'Truffle pasta close up' },
  { slot: 'gallery/instagram-2',           likes: '1.8K', comments: '54',  alt: 'Dark cocktail bar shot' },
  { slot: 'gallery/instagram-3',           likes: '3.1K', comments: '112', alt: 'Chef plating dish' },
  { slot: 'gallery/instagram-4',           likes: '2.7K', comments: '93',  alt: 'Restaurant interior mood' },
  { slot: 'gallery/instagram-5',           likes: '1.9K', comments: '61',  alt: 'Dessert with gold leaf' },
  { slot: 'gallery/instagram-6',           likes: '2.2K', comments: '78',  alt: 'Happy guests at private dining' },
];

export default function InstagramFeed() {
  return (
    <section style={{ background: '#0F172A' }} className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: GOLD, letterSpacing: '0.25em' }}>
            Social
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            Follow The Flavor
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Instagram size={18} style={{ color: '#E1306C' }} />
            <p
              style={{
                color: '#F8FAFC',
                fontSize: '1.05rem',
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
              }}
            >
              @thesaltedolive.delhi
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((post, i) => (
            <motion.a
              key={post.slot}
              href="https://instagram.com/thesaltedolive.delhi"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' as const }}
              className="relative group rounded-xl overflow-hidden aspect-square block"
              style={{ border: '1px solid transparent', transition: 'border-color 0.3s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = GOLD; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'transparent'; }}
            >
              <img
                src={`/airo-assets/images/${post.slot}`}
                alt={post.alt}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-75"
                style={{ filter: 'brightness(0.85) saturate(1.1)' }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(15,23,42,0.65)' }}
              >
                <Instagram size={22} style={{ color: '#fff' }} />
                <div className="flex items-center gap-3 text-white text-xs font-bold">
                  <span className="flex items-center gap-1">
                    <Heart size={12} fill="white" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={12} /> {post.comments}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }}
          className="text-center mt-10"
        >
          <p
            className="mb-5"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              fontStyle: 'italic',
              fontSize: '1rem',
            }}
          >
            Follow Us For Daily Specials &amp; Behind The Scenes
          </p>
          <a
            href="https://instagram.com/thesaltedolive.delhi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
              boxShadow: '0 4px 20px rgba(253,29,29,0.3)',
              fontFamily: "'Playfair Display', serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 30px rgba(253,29,29,0.45)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 20px rgba(253,29,29,0.3)';
            }}
          >
            <Instagram size={16} />
            Follow @thesaltedolive.delhi
          </a>
        </motion.div>
      </div>
    </section>
  );
}
