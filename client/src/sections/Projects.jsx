import { PROJECTS } from '../data/projects';
import { ArrowUpRightIcon } from '../components/Icons';
import './Projects.css';

export function Projects({ projects = PROJECTS }) {
  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="section-header">
        <h2 id="projects-heading" className="section-title">
          Projects
        </h2>
        <p className="section-lead">
          Selected full-stack, agentic AI, NLP, and machine learning projects.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            className="project-card"
          >
            <div className="project-header">
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-context">{project.context}</p>
              </div>

              <div className="project-links">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Repository <ArrowUpRightIcon />
                  </a>
                ) : (
                  <span className="link-placeholder">Repo: [Placeholder]</span>
                )}

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Demo <ArrowUpRightIcon />
                  </a>
                ) : (
                  <span className="link-placeholder">Demo: [Placeholder]</span>
                )}
              </div>
            </div>

            <p className="project-summary">{project.summary}</p>

            {project.highlights?.length > 0 && (
              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <ul className="project-stack" aria-label={`${project.title} technologies`}>
              {project.stack.map((tech) => (
                <li key={tech} className="stack-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
