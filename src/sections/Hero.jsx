import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { profile } from '../data/content';
import Roll from '../components/Roll';
import { finePointer } from '../lib/motion';

const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Amman', hour: '2-digit', minute: '2-digit' });

export default function Hero() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      {finePointer && (
        <div className="hero__cross" aria-hidden="true">
          <span />
          <span />
        </div>
      )}
      <div className="shell hero__inner">
        <div className="hero__top mono" data-hero-fade>
          <p>
            {profile.location} <span className="muted">· {time} local</span>
          </p>
          <p className="status">
            <span className="status__dot" aria-hidden="true" />
            {profile.status}
          </p>
        </div>

        <h1 id="hero-title" className="hero__name" data-hero-name>
          <span className="line" data-hero-line>
            <span data-split-hero>Omar Amjad</span>
          </span>{' '}
          <span className="line" data-hero-line>
            <span data-split-hero>Al Ajarmeh</span>
          </span>
        </h1>

        <hr className="rule" data-hero-rule />

        <div className="hero__foot">
          <p className="hero__role" data-hero-role>
            {profile.title}
          </p>
          <div data-hero-fade>
            <p className="hero__sub">{profile.sub}</p>
            <div className="hero__ctas">
              <a href="#work" className="btn btn--solid" data-magnetic>
                <Roll>View selected work</Roll>
                <span className="btn__icon" aria-hidden="true">
                  <ArrowDownRight size={18} strokeWidth={1.75} />
                </span>
              </a>
              <a href={`mailto:${profile.email}`} className="text-link">
                {profile.email}
              </a>
            </div>
          </div>
        </div>

        <hr className="rule" data-hero-rule />

        <p className="hero__meta mono" data-hero-fade>
          <span>{profile.degree}</span>
          <span>Al-Balqa Applied University</span>
          <span>{profile.graduated}</span>
        </p>
      </div>
    </section>
  );
}
