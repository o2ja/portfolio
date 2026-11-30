import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/content';
import Heading from '../components/Heading';
import Roll from '../components/Roll';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title" data-band>
      <div className="shell">
        <Heading id="contact-title">Let&apos;s build something.</Heading>
        <p className="contact__lede" data-reveal>
          Available immediately for full-time roles and freelance projects, remote or in Amman.
        </p>

        <div className="contact__email" data-reveal>
          <a href={`mailto:${profile.email}`} className="contact__address" data-magnetic>
            {profile.email}
            <ArrowUpRight size={28} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn--ghost btn--invert" onClick={copy}>
            <span aria-live="polite">
              <Roll>{copied ? 'Copied' : 'Copy email'}</Roll>
            </span>
            <span className="btn__icon" aria-hidden="true">
              {copied ? <Check size={15} strokeWidth={1.75} /> : <Copy size={15} strokeWidth={1.75} />}
            </span>
          </button>
        </div>

        <ul className="contact__links" data-reveal>
          {profile.links.map((l) => (
            <li key={l.label}>
              <span>{l.label}</span>
              <a
                href={l.href}
                className="text-link"
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {l.value}
              </a>
            </li>
          ))}
        </ul>

        <div className="contact__foot mono">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#main" className="contact__top">
            Back to top <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
