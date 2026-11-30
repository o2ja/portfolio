import { useLayoutEffect, useRef } from 'react';
import { initMotion } from './lib/motion';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

export default function App() {
  const root = useRef(null);
  useLayoutEffect(() => initMotion(root.current), []);

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="guides" aria-hidden="true">
        <div className="shell">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}
