import { SKILL_GROUPS } from '../data/skills';
import './Skills.css';

export function Skills() {
  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <div className="section-header">
        <h2 id="skills-heading" className="section-title">
          Skills
        </h2>
        <p className="section-lead">
          Languages, machine learning libraries, agentic AI frameworks, and infrastructure tools.
        </p>
      </div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className="skill-group">
            <h3 className="skill-group-title">{group.title}</h3>
            <ul className="skill-items">
              {group.items.map((skill) => (
                <li key={skill} className="skill-pill">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
