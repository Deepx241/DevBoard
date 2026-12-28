
import React from 'react';

function ProjectCard({ project }) {
  return (
    <div className="card bg-dark border-secondary h-100">
      <div className="card-body">

        {/* Project title and status */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="card-title text-white fw-bold mb-1">
              {project.name}
            </h5>
            <small className="text-secondary">
              {project.category}
            </small>
          </div>

          <span className={`badge bg-${project.statusColor}`}>
            {project.status}
          </span>
        </div>

        {/* Project description */}
        <p className="text-secondary small">
          {project.description}
        </p>

        {/* Progress */}
        <div className="d-flex justify-content-between mb-2">
          <small className="text-secondary">Progress</small>
          <small className="text-white">{project.progress}%</small>
        </div>

        <div className="progress bg-secondary mb-3" style={{ height: '6px' }}>
          <div
            className={`progress-bar bg-${project.progressColor}`}
            role="progressbar"
            style={{ width: `${project.progress}%` }}
            aria-valuenow={project.progress}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>

        {/* Deadline */}
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-secondary">
            <i className="bi bi-calendar3 me-2"></i>
            {project.deadline}
          </small>

          <button className="btn btn-outline-primary btn-sm">
            View Project
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProjectCard;
