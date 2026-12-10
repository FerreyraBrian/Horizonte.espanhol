import { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import CelestialCarousel from './components/CelestialCarousel/CelestialCarousel';
import PodcastShowcase from './components/PodcastShowcase/PodcastShowcase';
import GamesSection from './components/GamesSection/GamesSection';
import LeadForm from './components/LeadForm/LeadForm';
import SummerIntensiveForm from './components/SummerIntensiveForm/SummerIntensiveForm';
import Footer from './components/Footer/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import './styles/animations.css';

type ThemeMode = 'light' | 'dark';

export default function LandingHome() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const storedTheme = window.localStorage.getItem('theme');
    return storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'dark';
  });

  useScrollReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="integrated-home">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <CelestialCarousel />
        <PodcastShowcase />
        <GamesSection />
        <LeadForm />
        <SummerIntensiveForm />
      </main>
      <Footer />
    </div>
  );
}
