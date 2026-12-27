
import React from 'react';
import ProjectStats from '../components/common/ProjectStats';
import ProjectFilters from '../components/common/ProjectFilters';

function Projects() {
  return (
    <div>
      {/* Page Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold text-white mb-1">Projects</h2>
          <p className="text-secondary mb-0">
            Manage and track all your workspace projects.
          </p>
        </div>

        <button className="btn btn-primary">
          <i className="bi bi-plus-lg me-2"></i>
          New Project
        </button>
      </div>

      {/* Project Statistics */}
      <ProjectStats />

      {/* Search and Filters */}
      <ProjectFilters />
    </div>
  );
}

export default Projects;
