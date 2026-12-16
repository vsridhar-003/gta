import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/MotionPrimitives';
import IntroVideoOverlay from './components/IntroVideoOverlay';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import RapSheetSection from './components/RapSheetSection';
import TrophyVaultSection from './components/TrophyVaultSection';
import ChooseHeistSection from './components/ChooseHeistSection';
import LookbookSection from './components/LookbookSection';
import TransmitSection from './components/TransmitSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_IDS = ['about', 'missions', 'arsenal', 'rap-sheet', 'trophies', 'heists', 'lookbook', 'transmit'];

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [transmitPreset, setTransmitPreset] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    const targets = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.4, 0.7]
      }
    );

    targets.forEach((el) => observer.observe(el));
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 240);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const handleRevealStart = () => {
    setIntroReady(true);
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroReady(true);
    document.body.style.overflow = '';
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroReady(false);
    setShowIntro(true);
  };

  return (
    <>
      {showIntro && (
        <IntroVideoOverlay
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
      <CustomCursor />
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} introReady={introReady} />
      <main>
        <HeroSection introReady={introReady} onReplayIntro={handleReplayIntro} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection onSelectMission={setTransmitPreset} />
        <RapSheetSection />
        <TrophyVaultSection />
        <ChooseHeistSection onSelectTier={setTransmitPreset} />
        <LookbookSection />
        <TransmitSection preset={transmitPreset} />
      </main>
      <Footer />
    </>
  );
}
