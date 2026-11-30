// src/pages/Home.tsx
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Education from '../components/sections/Education';
import Certifications from '../components/sections/Certifications';
import GitHubActivity from '../components/sections/GitHubActivity';
import Contact from '../components/sections/Contact';

interface HomeProps {
  onOpenResume?: () => void;
}

export default function Home({ onOpenResume }: HomeProps) {
  return (
    <main id="main-content">
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <GitHubActivity />
      <Contact />
    </main>
  );
}
