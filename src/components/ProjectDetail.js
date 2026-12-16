import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import { getProjectBySlug } from "../data/projects";
import NotFound from "./NotFound";

const SITE_TITLE = "Buğra Yanılmaz";

const externalLink = ({ node, ...props }) => (
  // eslint-disable-next-line jsx-a11y/anchor-has-content
  <a {...props} target="_blank" rel="noopener noreferrer" />
);

// Renders a short Markdown string without wrapping it in a <p>.
function InlineMarkdown({ children }) {
  return (
    <ReactMarkdown
      components={{ p: ({ children: text }) => <>{text}</>, a: externalLink }}
    >
      {children}
    </ReactMarkdown>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (!project) return undefined;
    document.title = `${project.title} – ${SITE_TITLE}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  return (
    <div className="main-content active" key={project.slug}>
      <Link to="/projects" className="project-back-link">
        <FiArrowLeft /> All projects
      </Link>

      <header className="project-detail-header">
        <div className="project-card-meta">
          <span className="project-card-date">{project.date}</span>
          {project.inProgress && (
            <span className="project-status">In progress</span>
          )}
        </div>
        <h1 className="section-title project-detail-title">{project.title}</h1>
        {project.techStack.length > 0 && (
          <div className="tech-tags">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="project-detail-image">
        <img
          src={project.detailImage || project.image}
          alt={project.detailImageAlt || `${project.title} screenshot`}
        />
      </div>

      <section className="project-detail-body">
        <h2>Overview</h2>
        {project.description.map((paragraph) => (
          <p key={paragraph}>
            <InlineMarkdown>{paragraph}</InlineMarkdown>
          </p>
        ))}
      </section>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="project-detail-body project-screenshots">
          <h2>Screenshots</h2>
          {project.screenshots.map((shot, index) => (
            <figure key={shot.src} className="project-screenshot">
              {shot.question && (
                <h3 className="project-screenshot-question">
                  <span className="project-screenshot-number">
                    {index + 1}.
                  </span>
                  <InlineMarkdown>{shot.question}</InlineMarkdown>
                </h3>
              )}
              <div className="project-screenshot-image">
                <img
                  src={shot.src}
                  alt={shot.title}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <strong>{shot.title}</strong>{" "}
                <InlineMarkdown>{shot.caption}</InlineMarkdown>
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {project.demoUrl && (
        <a
          href={project.demoUrl}
          className="btn btn-primary project-demo-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Live Demo <FiArrowUpRight />
        </a>
      )}
    </div>
  );
}

export default ProjectDetail;
