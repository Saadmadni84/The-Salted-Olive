import { useRef } from 'react';

const GOLD = '#D4AF37';

const items = [
  '⭐ 4.9 Google Rating',
  '🏆 Delhi\'s Best Italian 2023',
  '📸 52K Instagram Family',
  '💑 500+ Proposals Hosted',
  '🍽️ 12,000+ Happy Guests',
  '👨‍🍳 Featured on NDTV Good Times',
  '🥂 200+ Wine Labels',
  '✨ Top 10 Restaurants India — Forbes',
  '🎂 1,000+ Birthday Celebrations',
  '🍝 Fresh Pasta Made Daily',
];

export default function RatingsTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      style={{ background: GOLD, overflow: 'hidden' }}
      className="py-3.5"
      onMouseEnter={() => {
        if (tickerRef.current) tickerRef.current.style.animationPlayState = 'paused';
      }}
      onMouseLeave={() => {
        if (tickerRef.current) tickerRef.current.style.animationPlayState = 'running';
      }}
    >
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker-scroll 40s linear infinite;
        }
      `}</style>

      <div ref={tickerRef} className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex-shrink-0 flex items-center text-sm font-bold"
            style={{ color: '#0F172A', paddingRight: '0', whiteSpace: 'nowrap' }}
          >
            {item}
            <span
              className="mx-5"
              style={{ color: 'rgba(15,23,42,0.35)', fontSize: '1.2rem' }}
            >
              ·
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
