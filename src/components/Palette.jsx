import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Copy, Search } from 'lucide-react';
import { profile, projects } from '../data/content';
import { scrollToId, setScrollLock } from '../lib/motion';

const link = (label) => profile.links.find((l) => l.label === label).href;
const veyra = projects.find((p) => p.liveUrl).liveUrl;

const COMMANDS = [
  ...['Work', 'Experience', 'Skills', 'About', 'Contact'].map((s) => ({
    group: 'Jump to',
    label: s,
    icon: ArrowRight,
    run: () => scrollToId(s.toLowerCase()),
  })),
  { group: 'Actions', label: `Copy email · ${profile.email}`, icon: Copy, copy: true },
  { group: 'Open', label: 'GitHub', icon: ArrowUpRight, href: link('GitHub') },
  { group: 'Open', label: 'LinkedIn', icon: ArrowUpRight, href: link('LinkedIn') },
  { group: 'Open', label: 'Veyra Recover', icon: ArrowUpRight, href: veyra },
];

export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

/** ⌘K / Ctrl+K command palette on a native modal <dialog> (focus trap and Escape come free). */
export default function Palette({ open, setOpen }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [note, setNote] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    const d = dialog.current;
    if (open && !d.open) {
      setQuery('');
      setActive(0);
      setNote('');
      d.showModal();
    } else if (!open && d.open) d.close();
    setScrollLock(open);
  }, [open]);

  const list = COMMANDS.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase()));

  const exec = async (c) => {
    if (!c) return;
    if (c.copy) {
      try {
        await navigator.clipboard.writeText(profile.email);
        setNote('Email copied to clipboard');
        setTimeout(() => setOpen(false), 900);
      } catch {
        window.location.href = `mailto:${profile.email}`;
      }
      return;
    }
    setOpen(false);
    if (c.href) window.open(c.href, '_blank', 'noopener,noreferrer');
    else c.run();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + list.length) % Math.max(list.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      exec(list[active]);
    }
  };

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Command palette"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && setOpen(false)}
      data-lenis-prevent
    >
      <div className="palette__field">
        <Search size={18} strokeWidth={1.5} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Jump to a section, copy email, open a link"
          aria-label="Search commands"
          aria-controls="palette-list"
          aria-activedescendant={list[active] ? `cmd-${active}` : undefined}
          autoComplete="off"
          spellCheck="false"
        />
        <kbd>Esc</kbd>
      </div>
      <ul id="palette-list" className="palette__list" role="listbox" aria-label="Commands">
        {list.map((c, i) => (
          <li
            key={c.label}
            id={`cmd-${i}`}
            role="option"
            aria-selected={i === active}
            className={i === active ? 'is-active' : undefined}
            onPointerMove={() => setActive(i)}
            onClick={() => exec(c)}
          >
            <c.icon size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>{c.label}</span>
            <small>{c.group}</small>
          </li>
        ))}
        {!list.length && <li className="palette__empty">Nothing matches “{query}”. Try “work” or “email”.</li>}
      </ul>
      <p className="palette__foot mono" aria-live="polite">
        {note || (
          <>
            <kbd>↑</kbd>
            <kbd>↓</kbd> move <kbd>Enter</kbd> run <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd> toggle
          </>
        )}
      </p>
    </dialog>
  );
}
