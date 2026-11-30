import Roll from '../components/Roll';
import { isMac } from '../components/Palette';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
];

export default function Nav({ onPalette }) {
  return (
    <header className="nav">
      <nav className="shell nav__bar" aria-label="Primary">
        <a href="#main" className="nav__mark">
          Omar Al Ajarmeh
        </a>
        <ul className="nav__links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>
                <Roll>{link.label}</Roll>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__end">
          <button type="button" className="nav__cmd mono" onClick={onPalette} aria-label="Open command palette" aria-haspopup="dialog">
            <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </button>
          <a href="#contact" className="btn btn--solid btn--sm">
            <Roll>Contact</Roll>
          </a>
        </div>
      </nav>
    </header>
  );
}
