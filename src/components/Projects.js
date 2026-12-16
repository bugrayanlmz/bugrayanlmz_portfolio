import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import projects from "../data/projects";

function Projects() {
  return (
    <div className="main-content active">
      <h1 className="section-title">Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="project-card"
          >
            <div
              className={`project-card-image ${
                project.imageFit === "contain"
                  ? "project-card-image--contain"
                  : ""
              }`}
            >
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-card-body">
              <div className="project-card-meta">
                <span className="project-card-date">{project.date}</span>
                {project.inProgress && (
                  <span className="project-status">In progress</span>
                )}
              </div>
              <h2 className="project-card-title">{project.title}</h2>
              <p className="project-card-summary">{project.summary}</p>
              <span className="project-card-more">
                View details <FiArrowRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Projects;
