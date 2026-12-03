import { useState } from 'react';
import { useReveal, useScrollState, useTheme } from './hooks.js';
import Ticker from './components/Ticker.jsx';
import Header, { sections } from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import About from './components/About.jsx';
import Backdrop from './components/Backdrop.jsx';
import Contact from './components/Contact.jsx';

const sectionIds = sections.map(([id]) => id);

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const { active, progress } = useScrollState(sectionIds);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  useReveal('.hero .facts > div, .section-head h2, .filters .chip, .project .kind, .project h3, .project .summary, .project .built li, .project .stack, .project .actions, .project .sketch, .contact h2, .email, .contact .actions .btn');

  return (
    <>
      <Backdrop />
      <a className="skip" href="#main">Skip to content</a>
      <Header active={active} progress={progress} theme={theme} onTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero theme={theme} />
        <Ticker />
        <Projects filter={filter} setFilter={setFilter} selected={selected} onOpen={setSelected} onClose={() => setSelected(null)} />
        <About />
      </main>
      <Contact />
    </>
  );
}
