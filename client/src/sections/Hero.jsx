import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import GradientASCII from '../components/GradientASCII';
import { ArrowUpRightIcon, MailIcon } from '../components/Icons';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-ascii-backdrop" aria-hidden="true">
        <GradientASCII
          colors={['#162238', '#45474D', '#7E89A4', '#BBC6E3']}
          shape="pinch"
          scale={1.85}
          softness={0.85}
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.84}
          glyphOpacity={0.5}
          gradientOpacity={0.34}
          glow={0.18}
          speed={0.65}
          grain={0.05}
          variation={3}
          lightMode={false}
          fontFamily='"Red Hat Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
        />
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <h1 id="hero-heading" className="hero-title">
            {PROFILE.headline}
          </h1>

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <ArrowUpRightIcon />
            </a>
            <a href="#contact" className="btn-secondary">
              <MailIcon />
              <span>Get in Touch</span>
            </a>
            {PROFILE.contact.resumeUrl ? (
              <a
                href={PROFILE.contact.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRightIcon />
              </a>
            ) : (
              <span className="resume-placeholder" title="Add resumeUrl in src/data/profile.js">
                Resume PDF: [Placeholder]
              </span>
            )}
          </div>

          <ul className="hero-links" aria-label="Direct profile links">
            <li>
              <a href={`mailto:${PROFILE.contact.email}`}>
                {PROFILE.contact.email}
              </a>
            </li>
            <li>
              <a href={PROFILE.contact.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRightIcon />
              </a>
            </li>
            <li>
              <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRightIcon />
              </a>
            </li>
          </ul>
        </div>

        <aside className="recruiter-sheet" aria-label="Recruiter quick summary">
          <div className="sheet-header">
            <h2 className="sheet-title">Candidate Snapshot</h2>
            <span className="sheet-status">Seeking Internships</span>
          </div>

          <dl className="sheet-facts">
            <div className="fact-row">
              <dt>Degree</dt>
              <dd>{PROFILE.education.degree}</dd>
            </div>
            <div className="fact-row">
              <dt>Institute</dt>
              <dd>{PROFILE.education.institution}</dd>
            </div>
            <div className="fact-row">
              <dt>Graduation</dt>
              <dd>Expected {PROFILE.education.expectedGraduation}</dd>
            </div>
            <div className="fact-row">
              <dt>GPA</dt>
              <dd className="mono-value">{PROFILE.education.gpa}</dd>
            </div>
            <div className="fact-row">
              <dt>Leadership</dt>
              <dd>Technical Domain Co-Lead, GeeksforGeeks Campus Body</dd>
            </div>
            <div className="fact-row">
              <dt>Problem Solving</dt>
              <dd>244+ LeetCode problems · 216-day streak</dd>
            </div>
          </dl>

          <div className="sheet-index">
            <h3 className="sheet-index-title">Featured Projects</h3>
            <ol className="sheet-project-list">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a href={`#project-${project.id}`}>
                    <span className="project-index-name">{project.title}</span>
                    <span className="project-index-context">{project.context}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
