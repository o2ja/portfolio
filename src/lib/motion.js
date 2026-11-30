import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = 'expo.out';
let lenis = null; // live instance while smooth scroll runs, for the palette's jumps

/** Scroll to a section by id: through Lenis when it runs, natively otherwise. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  // start first: a later start() (palette closing) would reset and cancel the scroll in flight
  if (lenis) {
    lenis.start();
    lenis.scrollTo(el); // Lenis applies the CSS scroll-padding-top itself
  }
  else el?.scrollIntoView();
}

/** Freeze page scroll under a modal (Lenis listens to the wheel even behind a dialog). */
export function setScrollLock(on) {
  if (lenis) on ? lenis.stop() : lenis.start();
}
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
      const intro = curtain(root);

      // Lenis and ScrollTrigger on one loop: the GSAP ticker drives Lenis (seconds -> ms)
      lenis = new Lenis({ autoRaf: false, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      hero(root, q, intro);
      headings(q);
      aboutLead(q);
      experience(q);
      skills(q);
      q('[data-band]').forEach(band);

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
      if (conditions.fine) off.push(...q('[data-magnetic]').map(magnetic), crosshair(root), cursor(root));

      return () => {
        off.forEach((fn) => fn());
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenis = null;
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
function hero(root, q, intro) {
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
        delay: intro,
      }),
  });
  SplitText.create(q('[data-hero-role]'), {
    type: 'lines,words',
    mask: 'lines',
    autoSplit: true,
    onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1.1, ease: EASE, stagger: 0.07, delay: intro + 0.45 }),
  });

  gsap
    .timeline({ defaults: { ease: EASE, duration: 1.3 }, delay: intro })
    .from(q('[data-hero-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.8, stagger: 0.1 }, 0.15)
    .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 18, stagger: 0.08, duration: 1.1 }, 0.7);

  // kinetic cover: the two name lines slide apart as the page leaves the hero
  const leave = { trigger: root.querySelector('.hero'), start: 'top top', end: 'bottom top', scrub: true };
  const [a, b] = q('[data-hero-line]');
  gsap.to(a, { xPercent: -8, ease: 'none', scrollTrigger: leave });
  gsap.to(b, { xPercent: 6, ease: 'none', scrollTrigger: leave });
  gsap.to(q('[data-hero-name]'), { yPercent: -14, ease: 'none', scrollTrigger: leave });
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

/** Intro curtain: name and year flash, then the ink panel lifts away (0.8s). Returns when the page is revealed. */
function curtain(root) {
  const el = root.querySelector('.curtain');
  gsap
    .timeline({ onComplete: () => gsap.set(el, { display: 'none' }) })
    .from(el.children, { yPercent: 100, autoAlpha: 0, duration: 0.3, ease: 'power3.out', stagger: 0.05 })
    .to(el.children, { autoAlpha: 0, duration: 0.15 }, 0.42)
    .to(el, { yPercent: -100, duration: 0.38, ease: 'power4.inOut' }, 0.42);
  return 0.55;
}

/** Dark bands open out of a rounded inset as they arrive. */
function band(el) {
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

/**
 * Dot and ring that trail the pointer. Over [data-cursor] the ring becomes a
 * pill carrying that label; over other links and buttons it swells.
 */
function cursor(root) {
  // two layers: the blended mark, and the label outside the blend so it keeps palette colours
  const [el, label] = root.querySelectorAll('.cursor');
  const html = document.documentElement;
  const x = gsap.quickTo([el, label], 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo([el, label], 'y', { duration: 0.35, ease: 'power3' });
  html.classList.add('has-cursor');

  const move = (e) => {
    x(e.clientX);
    y(e.clientY);
  };
  const over = (e) => {
    const tagged = e.target.closest('[data-cursor]');
    label.textContent = tagged ? tagged.dataset.cursor : '';
    el.classList.toggle('is-label', !!tagged);
    label.classList.toggle('is-label', !!tagged);
    el.classList.toggle('is-link', !tagged && !!e.target.closest('a, button, summary, [role="button"]'));
  };
  const enter = () => [el, label].forEach((c) => c.classList.add('is-on'));
  const out = () => [el, label].forEach((c) => c.classList.remove('is-on'));
  window.addEventListener('pointermove', move);
  document.addEventListener('pointerover', over);
  document.addEventListener('pointerenter', enter);
  document.addEventListener('pointerleave', out);
  window.addEventListener('pointermove', enter, { once: true });
  return () => {
    html.classList.remove('has-cursor');
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointermove', enter);
    document.removeEventListener('pointerover', over);
    document.removeEventListener('pointerenter', enter);
    document.removeEventListener('pointerleave', out);
  };
}
