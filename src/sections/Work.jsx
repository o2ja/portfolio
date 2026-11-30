import { ArrowUpRight, Plus } from 'lucide-react';
import { projects } from '../data/content';
import Heading from '../components/Heading';
import Schematic from '../components/Schematic';
import Roll from '../components/Roll';

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title" data-band>
      <div className="shell">
        <div className="work__head">
          <Heading id="work-title">Selected work</Heading>
          <p className="lede" data-reveal>
            Three systems built end to end, from data model and API to the interface people use every day. Run each diagram to watch a request move through it.
          </p>
        </div>

        {projects.map((p, i) => (
          <article key={p.id} className="project" aria-labelledby={`${p.id}-title`}>
            <hr className="rule" />
            <span className="project__accent" aria-hidden="true" />
            <header className="project__head">
              <span className="project__index" aria-hidden="true" data-reveal>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 id={`${p.id}-title`} className="project__name" data-split>
                  {p.name}
                </h3>
                <p className="project__tagline">{p.tagline}</p>
              </div>
              {p.liveUrl && (
                <a href={p.liveUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="View ↗">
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
                <p className="project__summary">{p.summary}</p>
                <ul className="tags">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <details className="drawer">
                  <summary>
                    Architecture &amp; details
                    <Plus className="drawer__icon" size={18} strokeWidth={1.5} aria-hidden="true" />
                  </summary>
                  <div className="drawer__body">
                    <p className="drawer__role">
                      <span>Role</span> {p.role}
                    </p>
                    <ul className="project__points">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>
              <Schematic system={p.system} name={p.name} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
