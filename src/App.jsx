import { useLayoutEffect, useRef, useState } from 'react';
import { initMotion, finePointer } from './lib/motion';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Palette from './components/Palette';

export default function App() {
  const root = useRef(null);
  const [palette, setPalette] = useState(false);
  useLayoutEffect(() => initMotion(root.current), []);

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="curtain" aria-hidden="true">
        <span className="curtain__mark mono">Omar Al Ajarmeh</span>
        <span className="curtain__mark mono">Portfolio 2026</span>
      </div>
      {finePointer && (
        <>
          <div className="cursor" aria-hidden="true" />
          <div className="cursor cursor__label" aria-hidden="true" />
        </>
      )}
      <div className="guides" aria-hidden="true">
        <div className="shell">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
      <Nav onPalette={() => setPalette(true)} />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Contact />
      <Palette open={palette} setOpen={setPalette} />
    </div>
  );
}
