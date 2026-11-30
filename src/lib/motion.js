import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'expo.out';

/**
 * All page motion in one place. Content is fully visible without JS; every
 * hidden state is set here, and only when the visitor allows motion.
 * Returns a cleanup that reverts tweens, triggers, listeners and Lenis.
 */
export function initMotion(root) {
  const q = (sel) => gsap.utils.toArray(sel, root);
  const mm = gsap.matchMedia(root);

  mm.add(
    { motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)' },
    ({ conditions }) => {
      navState(root);
      if (!conditions.motion) return;

      // Lenis and ScrollTrigger on one loop: the GSAP ticker drives Lenis (seconds -> ms)
      const lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // the authored moment: the name rises out of its line masks while the drawing rules extend
      gsap
        .timeline({ defaults: { ease: EASE, duration: 1.3 } })
        .from(q('[data-hero-line] > span'), { yPercent: 108, stagger: 0.09 })
        .from(q('[data-hero-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.6, stagger: 0.08 }, 0)
        .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 14, stagger: 0.07, duration: 1.1 }, 0.5);

      gsap.to(q('[data-hero-name]'), {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: root.querySelector('.hero'), start: 'top top', end: 'bottom top', scrub: true },
      });

      // section headings: masked rise
      q('[data-heading] > span').forEach((el) =>
        gsap.from(el, { yPercent: 105, duration: 1.2, ease: EASE, scrollTrigger: { trigger: el.parentElement, start: 'top 88%', once: true } }),
      );

      // blocks: one batched fade-up instead of a trigger per element
      gsap.set(q('[data-reveal]'), { autoAlpha: 0, y: 26 });
      ScrollTrigger.batch(q('[data-reveal]'), {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true }),
      });

      // timeline spine draws with scroll
      q('[data-rule]').forEach((el) =>
        gsap.from(el, {
          scaleY: 0,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
        }),
      );

      q('.schematic').forEach(schematic);

      const off = conditions.fine ? [...q('[data-magnetic]').map(magnetic), crosshair(root)] : [];

      return () => {
        off.forEach((fn) => fn());
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    },
  );

  return () => mm.revert();
}

/** Nav: solid once the page moves, tucks away on the way down, returns on the way up. */
function navState(root) {
  const nav = root.querySelector('.nav');
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle('is-scrolled', y > 24);
      nav.classList.toggle('is-hidden', self.direction === 1 && y > 480);
    },
  });
}

/** Diagram: boxes settle, connections draw, then a signal travels each path while it is on screen. */
function schematic(el) {
  const nodes = el.querySelectorAll('[data-node]');
  const edges = el.querySelectorAll('[data-edge]');
  const pulses = el.querySelectorAll('[data-pulse]');

  gsap
    .timeline({ scrollTrigger: { trigger: el, start: 'top 78%', once: true } })
    .from(nodes, { autoAlpha: 0, y: 8, duration: 0.9, ease: EASE, stagger: 0.06 })
    .fromTo(edges, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.07 }, 0.25);

  const loop = gsap.fromTo(
    pulses,
    { strokeDashoffset: 0.1 },
    { strokeDashoffset: -1, duration: 2.4, ease: 'none', stagger: { each: 0.5, repeat: -1, repeatDelay: 2 }, paused: true },
  );
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()) });
}

/** Pointer pull on primary controls. */
function magnetic(el) {
  const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
  const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
  const move = (e) => {
    const r = el.getBoundingClientRect();
    x((e.clientX - r.left - r.width / 2) * 0.22);
    y((e.clientY - r.top - r.height / 2) * 0.32);
  };
  const leave = () => {
    x(0);
    y(0);
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
  };
}

/** Hairline crosshair that follows the pointer across the hero's drawing grid. */
function crosshair(root) {
  const hero = root.querySelector('.hero');
  const cross = hero.querySelector('.hero__cross');
  const [h, v] = cross.children;
  const y = gsap.quickTo(h, 'y', { duration: 0.5, ease: 'power3' });
  const x = gsap.quickTo(v, 'x', { duration: 0.5, ease: 'power3' });
  const move = (e) => {
    const r = hero.getBoundingClientRect();
    x(e.clientX - r.left);
    y(e.clientY - r.top);
  };
  const enter = (e) => {
    const r = hero.getBoundingClientRect();
    gsap.set(v, { x: e.clientX - r.left });
    gsap.set(h, { y: e.clientY - r.top });
    gsap.to(cross, { autoAlpha: 1, duration: 0.4 });
  };
  const leave = () => gsap.to(cross, { autoAlpha: 0, duration: 0.4 });
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerenter', enter);
  hero.addEventListener('pointerleave', leave);
  return () => {
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerenter', enter);
    hero.removeEventListener('pointerleave', leave);
  };
}
