import Roll from '../components/Roll';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
];

export default function Nav() {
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
        <a href="#contact" className="btn btn--solid btn--sm">
          <Roll>Contact</Roll>
        </a>
      </nav>
    </header>
  );
}
