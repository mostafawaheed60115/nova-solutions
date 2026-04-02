import { useEffect } from 'react';
import './index.css';
import { recordVisit } from './api';
import { useScrollRevealAll } from './hooks/useScrollReveal';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Record visit on mount
  useEffect(() => {
    recordVisit();
  }, []);

  // Global scroll reveal
  useScrollRevealAll();

  return (
    <>
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Team />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
