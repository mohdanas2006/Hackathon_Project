import Hero from '../components/landing/Hero';
import TrackCards from '../components/landing/TrackCards';
import HowItWorks from '../components/landing/HowItWorks';
import Benefits from '../components/landing/Benefits';
import ProofOfWorkSection from '../components/landing/ProofOfWorkSection';
import LandingCTA, { Footer } from '../components/landing/LandingCTA';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <TrackCards />
      <HowItWorks />
      <Benefits />
      <ProofOfWorkSection />
      <LandingCTA />
      <Footer />
    </>
  );
}
