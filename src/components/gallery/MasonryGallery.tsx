import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const GOLD = '#D4AF37';

type Category = 'all' | 'dishes' | 'interiors' | 'bar' | 'events' | 'bts';

interface GalleryItem {
  id: number;
  slot: string;
  label: string;
  sub?: string;
  category: Category;
  span: 'tall' | 'wide' | 'square';
}

const items: GalleryItem[] = [
  { id: 1,  slot: 'gallery/truffle-risotto',       label: 'Truffle Mushroom Risotto', sub: '₹1,850',                category: 'dishes',    span: 'tall'   },
  { id: 2,  slot: 'gallery/dining-room-wide',       label: 'The Main Hall',                                          category: 'interiors', span: 'wide'   },
  { id: 3,  slot: 'gallery/negroni-cocktail',       label: 'Olive Negroni',                                          category: 'bar',       span: 'square' },
  { id: 4,  slot: 'gallery/chef-in-action',         label: 'Chef Marco in Action',                                   category: 'bts',       span: 'wide'   },
  { id: 5,  slot: 'gallery/butter-chicken-lasagna', label: 'Butter Chicken Lasagna',                                 category: 'dishes',    span: 'tall'   },
  { id: 6,  slot: 'gallery/birthday-celebration',   label: 'Birthday at The Olive',                                  category: 'events',    span: 'square' },
  { id: 7,  slot: 'gallery/wine-cellar',            label: 'The Cellar',                                             category: 'interiors', span: 'square' },
  { id: 8,  slot: 'gallery/chocolate-fondant',      label: 'Dark Chocolate Fondant',                                 category: 'dishes',    span: 'tall'   },
  { id: 9,  slot: 'gallery/private-dining-setup',   label: 'The Vineyard Suite',                                     category: 'events',    span: 'wide'   },
  { id: 10, slot: 'gallery/pasta-making-bts',       label: 'Made Fresh Daily',                                       category: 'bts',       span: 'square' },
  { id: 11, slot: 'gallery/saffron-spritz',         label: 'Saffron Spritz',                                         category: 'bar',       span: 'wide'   },
  { id: 12, slot: 'gallery/proposal-setup',         label: 'Il Momento Package',                                     category: 'events',    span: 'tall'   },
];

const tabs: { key: Category; label: string }[] = [
  { key: 'all',       label: 'All' },
  { key: 'dishes',    label: '🍽️ Signature Dishes' },
  { key: 'interiors', label: '🏛️ Interiors & Ambiance' },
  { key: 'bar',       label: '🍷 Bar & Cocktails' },
  { key: 'events',    label: '🎉 Events & Celebrations' },
  { key: 'bts',       label: '👨‍🍳 Behind The Scenes' },
];

function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(5,10,20,0.96)' }}
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center z-10 transition-all duration-200"
        style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'rgba(15,23,42,0.8)' }}
        onClick={onClose}
        aria-label="Close"
      >
        <X size={18} />
      </button>

      {/* Prev */}
      <button
        className="absolute left-4 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-200"
        style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'rgba(15,23,42,0.8)' }}
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next */}
      <button
        className="absolute right-4 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-200"
        style={{ border: `1px solid ${GOLD}66`, color: GOLD, background: 'rgba(15,23,42,0.8)' }}
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next"
      >
        <ChevronRight size={22} />
      </button>

      {/* Image */}
      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-4xl max-h-[85vh] mx-16"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={`/airo-assets/images/${item.slot}`}
          alt={item.label}
          className="rounded-2xl object-contain max-h-[80vh] w-auto"
          style={{ border: `1px solid ${GOLD}44`, boxShadow: `0 0 60px ${GOLD}22` }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 rounded-b-2xl px-5 py-3"
          style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.95), transparent)' }}
        >
          <p style={{ fontFamily: "'Playfair Display', serif", color: GOLD, fontWeight: 600 }}>
            {item.label}
          </p>
          {item.sub && <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.sub}</p>}
        </div>
      </motion.div>

      {/* Counter */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1.5 rounded-full"
        style={{ background: 'rgba(15,23,42,0.8)', color: GOLD, border: `1px solid ${GOLD}44` }}
      >
        {index + 1} / {items.length}
      </div>
    </motion.div>
  );
}

export default function MasonryGallery() {
  const [activeTab, setActiveTab] = useState<Category>('all');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeTab === 'all' ? items : items.filter((i) => i.category === activeTab);
  const visible = showAll ? filtered : filtered.slice(0, 12);

  const openLightbox = useCallback((idx: number) => setLightboxIndex(idx), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => setLightboxIndex((i) => (i !== null ? (i - 1 + visible.length) % visible.length : 0)), [visible.length]);
  const nextImage = useCallback(() => setLightboxIndex((i) => (i !== null ? (i + 1) % visible.length : 0)), [visible.length]);

  return (
    <section style={{ background: '#0F172A' }} className="pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); setShowAll(false); }}
              className="px-4 py-2 rounded-full text-xs font-bold transition-all duration-200"
              style={
                activeTab === tab.key
                  ? { background: GOLD, color: '#0F172A', border: `1px solid ${GOLD}` }
                  : { background: 'transparent', color: GOLD, border: `1px solid ${GOLD}55` }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-3"
            style={{ columnGap: '12px' }}
          >
            {visible.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: 'easeOut' as const }}
                className="relative group cursor-pointer rounded-2xl overflow-hidden mb-3 break-inside-avoid"
                style={{
                  border: `1px solid transparent`,
                  transition: 'border-color 0.3s ease',
                }}
                onClick={() => openLightbox(idx)}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = GOLD;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent';
                }}
              >
                <img
                  src={`/airo-assets/images/${item.slot}`}
                  alt={item.label}
                  className="w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-100"
                  style={{
                    filter: 'brightness(0.8) saturate(1.05)',
                    height: item.span === 'tall' ? '420px' : item.span === 'wide' ? '260px' : '300px',
                    display: 'block',
                  }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.3) 60%, transparent 100%)' }}
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <p
                        className="font-bold text-sm"
                        style={{ fontFamily: "'Playfair Display', serif", color: GOLD }}
                      >
                        {item.label}
                      </p>
                      {item.sub && (
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.65)' }}>
                          {item.sub}
                        </p>
                      )}
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${GOLD}22`, border: `1px solid ${GOLD}66` }}
                    >
                      <ZoomIn size={14} style={{ color: GOLD }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more */}
        {!showAll && filtered.length > 12 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-200"
              style={{
                border: `1px solid ${GOLD}66`,
                color: GOLD,
                background: 'transparent',
                fontFamily: "'Playfair Display', serif",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}18`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              View Full Gallery
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={visible}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
