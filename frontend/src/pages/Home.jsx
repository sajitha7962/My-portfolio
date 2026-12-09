import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Achievements from '../components/Achievements.jsx';
import CodingProfiles from '../components/CodingProfiles.jsx';
import ResumeSection from '../components/ResumeSection.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.state]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <CodingProfiles />
      <ResumeSection />
      <Contact />
    </>
  );
}
