import { MapPin, Phone, Clock, Car } from 'lucide-react';

const GOLD = '#D4AF37';

export default function MapEmbed() {
  return (
    <section style={{ background: '#0F172A' }}>
      {/* Location strip */}
      <div
        className="py-3 px-4"
        style={{ background: '#0A0F1A', borderTop: `2px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}33` }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {[
            {
              icon: MapPin,
              text: 'DLF Emporio, Vasant Kunj',
              href: 'https://maps.google.com/?q=DLF+Emporio+Vasant+Kunj+New+Delhi',
            },
            { icon: Phone, text: '+91 11 4567 8900', href: 'tel:+911145678900' },
            { icon: Clock, text: 'Open Now: Until 11:30 PM', href: null },
            { icon: Car, text: 'Free Valet Parking', href: null },
          ].map((item) => {
            const Icon = item.icon;
            const inner = (
              <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: GOLD }}>
                <Icon size={12} />
                {item.text}
              </span>
            );
            return item.href ? (
              <a
                key={item.text}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-200 hover:opacity-70"
              >
                {inner}
              </a>
            ) : (
              <span key={item.text}>{inner}</span>
            );
          })}
        </div>
      </div>

      {/* Map */}
      <div
        style={{
          borderTop: `2px solid ${GOLD}`,
          borderBottom: `2px solid ${GOLD}`,
          height: '400px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <iframe
          title="The Salted Olive Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.3!2d77.1578!3d28.5355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d3b9e5c5c5d%3A0x1234567890abcdef!2sDLF%20Emporio%2C%20Nelson%20Mandela%20Marg%2C%20Vasant%20Kunj%2C%20New%20Delhi%2C%20Delhi%20110070!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.85)', display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
