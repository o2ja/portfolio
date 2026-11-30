import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import Heading from '../components/Heading';
import Schematic from '../components/Schematic';
import Roll from '../components/Roll';

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="shell">
        <div className="work__head">
          <Heading id="work-title">Selected work</Heading>
          <p className="lede" data-reveal>
            Three systems built end to end, from data model and API to the interface people use every day.
          </p>
        </div>

        {projects.map((p) => (
          <article key={p.id} className="project" aria-labelledby={`${p.id}-title`}>
            <hr className="rule" />
            <span className="project__accent" aria-hidden="true" />
            <header className="project__head">
              <h3 id={`${p.id}-title`} className="project__name" data-split>
                {p.name}
              </h3>
              <p className="project__tagline">{p.tagline}</p>
              {p.liveUrl && (
                <a href={p.liveUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-magnetic>
                  <Roll>{new URL(p.liveUrl).host}</Roll>
                  <span className="btn__icon" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={1.75} />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </header>

            <div className="project__body">
              <div className="project__text" data-reveal>
                <dl className="project__meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{p.role}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>
                      <ul className="tags">
                        {p.stack.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <ul className="project__points">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <Schematic system={p.system} name={p.name} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
