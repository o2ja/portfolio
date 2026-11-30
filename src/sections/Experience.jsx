import { experience } from '../data/content';
import Heading from '../components/Heading';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell split">
        <Heading id="experience-title">Experience</Heading>
        <div className="jobs">
          <span className="jobs__spine" data-rule aria-hidden="true" />
          <ol>
          {experience.map((job) => (
            <li key={job.role} className="job" data-reveal>
              <p className="job__period mono">{job.period}</p>
              <div>
                <h3 className="job__role">{job.role}</h3>
                <p className="job__where">
                  {job.company} · {job.location}
                </p>
                <ul className="job__points">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
