import { summary } from '../data/content';
import Heading from '../components/Heading';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell split">
        <Heading id="about-title">About</Heading>
        <div className="about__body">
          <p className="about__lead" data-scrub-words>
            {summary.lead}
          </p>
          {summary.body.map((p) => (
            <p key={p} className="about__text" data-reveal>
              {p}
            </p>
          ))}
          <dl className="facts" data-reveal>
            {summary.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
