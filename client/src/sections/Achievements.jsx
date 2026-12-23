import { ACHIEVEMENTS } from '../data/profile';
import './Achievements.css';

export function Achievements() {
  return (
    <section id="achievements" className="section-block" aria-labelledby="achievements-heading">
      <div className="section-header">
        <h2 id="achievements-heading" className="section-title">
          Achievements
        </h2>
        <p className="section-lead">
          Competitive programming consistency, coursework grades, and hackathon results.
        </p>
      </div>

      <div className="achievements-grid">
        {ACHIEVEMENTS.map((item) => (
          <article key={item.id} className="achievement-card">
            <p className="achievement-metric">{item.metric}</p>
            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
