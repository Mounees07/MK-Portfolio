import { About } from './components/About';
import { Belief } from './components/Belief';
import { Chrome } from './components/Chrome';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { Record } from './components/Record';
import { Reels } from './components/Reels';
import { Skills } from './components/Skills';
import { Work } from './components/Work';
import { portfolio } from './data/portfolio';
import { AgentsCanvas } from './lib/agents';

export default function App() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>

      <Chrome />
      <AgentsCanvas names={portfolio.agents} />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Reels />
        <Work />
        <Skills />
        <Journey />
        <Record />
        <Belief />
        <Marquee />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
