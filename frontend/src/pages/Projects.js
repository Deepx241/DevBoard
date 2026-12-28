
import React from 'react';
import ProjectCard from '../components/common/ProjectCard';
import ProjectStats from '../components/common/ProjectStats';
import ProjectFilters from '../components/common/ProjectFilters';

function Projects() {

  // Temporary project data
  const projects = [
    {
      id: 1,
      name: 'MovieFlux',
      category: 'Web Development',
      status: 'In Progress',
      statusColor: 'primary',
      description: 'Movie discovery and exploration platform.',
      progress: 65,
      progressColor: 'primary',
      deadline: 'Jan 15, 2027'
    },
    {
      id: 2,
      name: 'CollegeIQ',
      category: 'Education',
      status: 'Completed',
      statusColor: 'success',
      description: 'Smart college management platform.',
      progress: 100,
      progressColor: 'success',
      deadline: 'Dec 20, 2026'
    },
    {
      id: 3,
      name: 'Problem Tracker',
      category: 'Productivity',
      status: 'In Progress',
      statusColor: 'info',
      description: 'Track coding problems and practice progress.',
      progress: 40,
      progressColor: 'info',
      deadline: 'Feb 10, 2027'
    }
  ];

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

      {/* Project Cards */}
      <div className="row g-3 mt-2">
        {projects.map((project) => (
          <div className="col-12 col-md-6 col-xl-4" key={project.id}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

    </div>
  );
}

export default Projects;
