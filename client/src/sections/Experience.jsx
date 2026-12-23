import { EXPERIENCE } from '../data/profile';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section-block" aria-labelledby="experience-heading">
      <div className="section-header">
        <h2 id="experience-heading" className="section-title">
          Experience
        </h2>
        <p className="section-lead">
          Campus technical leadership and community engineering.
        </p>
      </div>

      <div className="experience-list">
        {EXPERIENCE.map((item) => (
          <article key={item.id} className="experience-card">
            <div className="experience-top">
              <div>
                <h3 className="experience-role">{item.role}</h3>
                <p className="experience-org">{item.organization}</p>
              </div>
              <span className="experience-period">{item.period}</span>
            </div>

            <ul className="experience-highlights">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
