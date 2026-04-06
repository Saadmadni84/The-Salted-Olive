import { motion } from 'motion/react';
import { Instagram, Linkedin } from 'lucide-react';

const GOLD = '#D4AF37';
const PURPLE = '#7C3AED';
const CARD_BG = '#1E293B';
const MUTED = '#94A3B8';
const SECTION_BG = '#080E1A';

interface TeamMember {
  name: string;
  role: string;
  badgeColor: string;
  bio: string;
  speciality: string[];
  image: string;
  socialIcon: 'instagram' | 'linkedin';
}

const team: TeamMember[] = [
  {
    name: 'Chef Marco Rossi',
    role: 'Executive Chef & Co-Founder',
    badgeColor: PURPLE,
    bio: 'Born in Bologna, trained at Le Cordon Bleu Paris, Marco brings 18 years of Italian fine dining mastery to Delhi. His philosophy: respect the ingredient, trust the process.',
    speciality: ['Italian', 'Pasta', 'Truffle'],
    image: '/airo-assets/images/team/marco-rossi-chef',
    socialIcon: 'instagram',
  },
  {
    name: 'Chef Ananya Kapoor',
    role: 'Head of Fusion Cuisine',
    badgeColor: PURPLE,
    bio: 'IHM Mumbai gold medalist, stage at Noma Copenhagen. Ananya is the creative force behind our iconic fusion dishes that have redefined Delhi\'s dining scene.',
    speciality: ['Fusion', 'Innovation', 'Spices'],
    image: '/airo-assets/images/team/ananya-kapoor-chef',
    socialIcon: 'instagram',
  },
  {
    name: 'Vikram Nair',
    role: 'Head Sommelier & Bar Director',
    badgeColor: GOLD,
    bio: 'WSET Level 4 certified, Vikram has curated a cellar of 200+ labels from 14 countries. His cocktail program blends Italian aperitivo culture with Indian botanical spirits.',
    speciality: ['Wine', 'Cocktails', 'Spirits'],
    image: '/airo-assets/images/team/vikram-nair-sommelier',
    socialIcon: 'instagram',
  },
  {
    name: 'Priya Mehta',
    role: 'Co-Founder & Director',
    badgeColor: GOLD,
    bio: 'Cornell Hotel School alumna, Priya built The Salted Olive from a 30-seat dream into Delhi\'s most awarded fine dining destination in just 5 years.',
    speciality: ['Hospitality', 'Vision', 'Growth'],
    image: '/airo-assets/images/team/priya-mehta-director',
    socialIcon: 'linkedin',
  },
];

export default function MeetTheTeam() {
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
            Our People
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: GOLD,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
            }}
          >
            The People Behind The Magic
          </h2>
          <p
            className="mt-3 max-w-md mx-auto"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: 'rgba(255,255,255,0.55)',
              fontSize: '1.1rem',
              fontStyle: 'italic',
            }}
          >
            Passionate professionals who live and breathe hospitality
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to right, transparent, ${GOLD})` }} />
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: GOLD }} />
            <div style={{ height: '1px', width: '50px', background: `linear-gradient(to left, transparent, ${GOLD})` }} />
          </div>
        </motion.div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' as const }}
              whileHover={{ y: -6, boxShadow: `0 0 30px ${GOLD}1A, 0 20px 40px rgba(0,0,0,0.5)` }}
              className="rounded-2xl p-6 flex flex-col items-center text-center"
              style={{
                background: CARD_BG,
                border: `1px solid ${GOLD}33`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* Profile image with gold ring */}
              <div
                className="relative mb-4"
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  padding: '3px',
                  background: `linear-gradient(135deg, ${GOLD}, ${GOLD}55)`,
                  boxShadow: `0 0 20px ${GOLD}33`,
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-full"
                  style={{ filter: 'brightness(0.9) saturate(1.1)' }}
                />
              </div>

              {/* Role badge */}
              <span
                className="text-xs font-bold px-3 py-1 rounded-full mb-3"
                style={{
                  background: `${member.badgeColor}22`,
                  color: member.badgeColor,
                  border: `1px solid ${member.badgeColor}55`,
                  letterSpacing: '0.04em',
                }}
              >
                {member.role}
              </span>

              <h3
                className="font-bold mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#F8FAFC',
                  fontSize: '1.05rem',
                }}
              >
                {member.name}
              </h3>

              <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: MUTED, lineHeight: 1.75 }}>
                {member.bio}
              </p>

              {/* Speciality tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                {member.speciality.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      border: `1px solid ${GOLD}44`,
                      color: GOLD,
                      background: `${GOLD}0A`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Social icon */}
              <button
                className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ border: `1px solid ${GOLD}44`, color: GOLD, background: 'transparent' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${GOLD}22`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                aria-label={`${member.name} social`}
              >
                {member.socialIcon === 'instagram' ? (
                  <Instagram size={14} />
                ) : (
                  <Linkedin size={14} />
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
