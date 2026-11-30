import { skills } from '../data/content';
import Heading from '../components/Heading';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="shell split">
        <Heading id="skills-title">Skills</Heading>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group} className="skills__row" data-reveal>
              <dt>{s.group}</dt>
              <dd>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
