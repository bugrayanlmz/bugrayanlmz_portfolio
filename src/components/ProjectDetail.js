import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { getProjectBySlug } from "../data/projects";
import NotFound from "./NotFound";

const SITE_TITLE = "Buğra Yanılmaz";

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
        <span className="project-card-date">{project.date}</span>
        <h1 className="section-title project-detail-title">{project.title}</h1>
        <div className="tech-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="project-detail-image">
        <img src={project.image} alt={`${project.title} screenshot`} />
      </div>

      <section className="project-detail-body">
        <h2>Overview</h2>
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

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
