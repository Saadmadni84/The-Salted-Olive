import AboutHero from '@/components/about/AboutHero';
import StorySplit from '@/components/about/StorySplit';
import StatsBar from '@/components/about/StatsBar';
import PhilosophyCards from '@/components/about/PhilosophyCards';
import MeetTheTeam from '@/components/about/MeetTheTeam';
import AwardsRow from '@/components/about/AwardsRow';
import PressQuotes from '@/components/about/PressQuotes';
import VisitCTA from '@/components/about/VisitCTA';

export default function AboutPage() {
  return (
    <>
      <title>Our Story — The Salted Olive</title>
      <meta
        name="description"
        content="Discover the story behind The Salted Olive — born from a passion for Italian cuisine and Indian spices. Meet our team, explore our philosophy, and learn what makes us Delhi's most awarded fine dining restaurant."
      />

      <AboutHero />
      <StorySplit />
      <StatsBar />
      <PhilosophyCards />
      <MeetTheTeam />
      <AwardsRow />
      <PressQuotes />
      <VisitCTA />
    </>
  );
}
