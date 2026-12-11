import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ReceiptsSection } from './components/ReceiptsSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { CredentialsDeckSection } from './components/CredentialsDeckSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { CONTACT_TOPICS } from './data/portfolioData';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);

  const handleOpenContact = (topic?: string) => {
    if (topic) {
      setContactTopic(topic);
    }
    setIsContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F2F2F2] text-[#000000]">
        {/* Subtle paper grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-40 opacity-90"
        />

        <div className="relative z-10">
          <Navbar onOpenContact={() => handleOpenContact()} />
          <main>
            <HeroSection />
            <IntroSection />
            <ReceiptsSection />
            <SelectedWorkSection />
            <ServicesSection onInquireCapability={(topic) => handleOpenContact(topic)} />
            <CredentialsDeckSection />
          </main>
          <FooterSection onOpenContact={() => handleOpenContact()} />
        </div>

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          initialTopic={contactTopic}
        />
      </div>
    </MotionConfig>
  );
}
