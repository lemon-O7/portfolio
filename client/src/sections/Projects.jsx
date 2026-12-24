import { useEffect, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { ArrowUpRightIcon } from '../components/Icons';
import './Projects.css';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

function normalizeProject(item) {
  return {
    id: item.slug || item.id,
    order: item.order,
    title: item.title,
    context: item.context || '',
    summary: item.summary,
    highlights: Array.isArray(item.highlights) ? item.highlights : [],
    stack: Array.isArray(item.tech) ? item.tech : Array.isArray(item.stack) ? item.stack : [],
    repoUrl: item.githubUrl ?? item.repoUrl ?? null,
    demoUrl: item.liveUrl ?? item.demoUrl ?? null,
    image: item.image ?? null,
  };
}

export function Projects({ projects: initialProjects = PROJECTS }) {
  const [projects, setProjects] = useState(initialProjects);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/projects`, {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data = await response.json();
        if (Array.isArray(data?.projects) && data.projects.length > 0) {
          setProjects(data.projects.map(normalizeProject));
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          // Keep local fallback projects when backend is unreachable
        }
      }
    }

    loadProjects();

    return () => controller.abort();
  }, []);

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
                {project.context && <p className="project-context">{project.context}</p>}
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
