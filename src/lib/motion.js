import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = 'expo.out';
const once = (trigger, start = 'top 86%') => ({ trigger, start, once: true });

/**
 * All page motion in one place. Content is fully visible without JS; every
 * hidden state is set here, and only when the visitor allows motion.
 * Returns a cleanup that reverts tweens, splits, triggers, listeners and Lenis.
 */
export function initMotion(root) {
  const q = (sel) => gsap.utils.toArray(sel, root);
  const mm = gsap.matchMedia(root);

  mm.add(
    { motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)' },
    ({ conditions }) => {
      scrollState(root);
      if (!conditions.motion) return;

      // Lenis and ScrollTrigger on one loop: the GSAP ticker drives Lenis (seconds -> ms)
      const lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      hero(root, q);
      headings(q);
      aboutLead(q);
      experience(q);
      skills(q);
      contact(root);

      // remaining blocks: one batched fade-up instead of a trigger per element
      gsap.set(q('[data-reveal]'), { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(q('[data-reveal]'), {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.1, overwrite: true }),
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

      const off = q('.schematic').map((el) => schematic(el, conditions.fine));
      if (conditions.fine) off.push(...q('[data-magnetic]').map(magnetic), crosshair(root));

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

/** Progress hairline and nav state: solid once the page moves, tucked away going down, back going up. */
function scrollState(root) {
  const nav = root.querySelector('.nav');
  const bar = root.querySelector('.progress');
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      bar.style.transform = `scaleX(${self.progress})`;
      nav.classList.toggle('is-scrolled', y > 24);
      nav.classList.toggle('is-hidden', self.direction === 1 && y > 480);
    },
  });
}

/** The authored moment: letters of the name rise and settle in sequence while the drawing rules extend. */
function hero(root, q) {
  SplitText.create(q('[data-split-hero]'), {
    type: 'words,chars',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.chars, {
        yPercent: 118,
        rotate: 7,
        transformOrigin: '0% 100%',
        duration: 1.25,
        ease: EASE,
        stagger: 0.032,
        delay: 0.1,
      }),
  });
  SplitText.create(q('[data-hero-role]'), {
    type: 'lines,words',
    mask: 'lines',
    autoSplit: true,
    onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1.1, ease: EASE, stagger: 0.07, delay: 0.55 }),
  });

  gsap
    .timeline({ defaults: { ease: EASE, duration: 1.3 } })
    .from(q('[data-hero-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.8, stagger: 0.1 }, 0.15)
    .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 18, stagger: 0.08, duration: 1.1 }, 0.7);

  gsap.to(q('[data-hero-name]'), {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: root.querySelector('.hero'), start: 'top top', end: 'bottom top', scrub: true },
  });
}

/** Section headings and project names: characters rise out of their line mask. */
function headings(q) {
  SplitText.create(q('[data-split]'), {
    type: 'lines,chars',
    mask: 'lines',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.chars, {
        yPercent: 110,
        duration: 1.1,
        ease: EASE,
        stagger: 0.018,
        scrollTrigger: once(self.elements[0], 'top 88%'),
      }),
  });
}

/** About lead reads itself in: words brighten as they cross the viewport, ending fully opaque. */
function aboutLead(q) {
  SplitText.create(q('[data-scrub-words]'), {
    type: 'words',
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: self.elements[0], start: 'top 82%', end: 'bottom 50%', scrub: 0.5 },
        },
      ),
  });
}

function experience(q) {
  q('.job').forEach((job) =>
    gsap
      .timeline({ defaults: { ease: EASE, duration: 1 }, scrollTrigger: once(job) })
      .from(job.querySelector('.job__period'), { autoAlpha: 0, x: -16 })
      .from(job.querySelectorAll('.job__role, .job__where'), { autoAlpha: 0, y: 22, stagger: 0.08 }, '<0.05')
      .from(job.querySelectorAll('.job__points li'), { autoAlpha: 0, y: 16, stagger: 0.09 }, '<0.2'),
  );
}

function skills(q) {
  q('.skills__row').forEach((row) =>
    gsap
      .timeline({ defaults: { ease: EASE, duration: 0.9 }, scrollTrigger: once(row, 'top 90%') })
      .from(row.querySelector('dt'), { autoAlpha: 0, x: -18 })
      .from(row.querySelectorAll('.pills li'), { autoAlpha: 0, y: 14, scale: 0.94, stagger: 0.035 }, '<0.08'),
  );
}

/** The navy band opens out of a rounded inset as it arrives. */
function contact(root) {
  const el = root.querySelector('.contact');
  gsap.fromTo(
    el,
    { clipPath: 'inset(6% 3% 0% 3% round 28px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } },
  );
}

/**
 * Diagram: the panel wipes open, boxes settle, connections draw, then a signal
 * travels each path while it is on screen. Hovering the project speeds it up.
 */
function schematic(el, fine) {
  const nodes = el.querySelectorAll('[data-node]');
  const edges = el.querySelectorAll('[data-edge]');
  const pulses = el.querySelectorAll('[data-pulse]');

  gsap
    .timeline({ scrollTrigger: once(el, 'top 80%') })
    .from(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power4.inOut', clearProps: 'clipPath' })
    .from(nodes, { autoAlpha: 0, y: 10, duration: 0.9, ease: EASE, stagger: 0.05 }, 0.5)
    .fromTo(edges, { strokeDasharray: 1000, strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.06 }, 0.7);

  // offsets are in pathLength=1000 units: GSAP rounds px values, so a 0..1 scale would snap
  const loop = gsap.fromTo(
    pulses,
    { strokeDashoffset: 100 },
    { strokeDashoffset: -1000, duration: 2.4, ease: 'none', stagger: { each: 0.5, repeat: -1, repeatDelay: 2 }, paused: true },
  );
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()) });

  const card = el.closest('.project');
  if (!fine || !card) return () => {};
  const fast = () => gsap.to(loop, { timeScale: 3, duration: 0.5, ease: 'power2.out' });
  const slow = () => gsap.to(loop, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
  card.addEventListener('pointerenter', fast);
  card.addEventListener('pointerleave', slow);
  return () => {
    card.removeEventListener('pointerenter', fast);
    card.removeEventListener('pointerleave', slow);
  };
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
    hero.removeEventListener('pointerleave', leave);
    hero.removeEventListener('pointerenter', enter);
  };
}
