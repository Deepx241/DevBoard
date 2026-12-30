
import React, { useState } from 'react';

import ProjectCard from '../components/common/ProjectCard';
import ProjectStats from '../components/common/ProjectStats';
import ProjectFilters from '../components/common/ProjectFilters';
import ProjectModal from '../components/common/ProjectModal';

function Projects({ projects, setProjects }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);

  // Add a new project to the shared projects array
  const handleCreateProject = (newProject) => {
    setProjects((prevProjects) => [
      ...prevProjects,
      {
        ...newProject,
        statusColor:
          newProject.status === 'Completed'
            ? 'success'
            : newProject.status === 'On Hold'
            ? 'warning'
            : 'primary',
        progressColor: 'primary'
      }
    ]);

    setShowModal(false);
  };

  // Search and filter projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === 'All' ||
      project.status.toLowerCase() === status.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {/* Page Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Projects</h2>
          <p className="text-secondary mb-0">
            Manage and track all your projects in one place.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-lg me-2"></i>
          New Project
        </button>
      </div>

      {/* Project Statistics */}
      <ProjectStats projects={projects} />

      {/* Project Status Guide */}
      <div className="card bg-dark border-secondary mb-4">
        <div className="card-body py-3">
          <h6 className="text-white fw-bold mb-3">
            Project Status Guide
          </h6>

          <div className="d-flex flex-wrap gap-4">
            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-primary">Active</span>
              <small className="text-secondary">
                Currently working
              </small>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-warning text-dark">On Hold</span>
              <small className="text-secondary">
                Temporarily paused
              </small>
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-success">Completed</span>
              <small className="text-secondary">
                Successfully finished
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <ProjectFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {/* Project Cards */}
      <div className="row g-4 mt-2">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div className="col-12 col-md-6 col-xl-4" key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <i className="bi bi-folder2-open fs-1 text-secondary"></i>
            <h5 className="mt-3">No projects found</h5>
            <p className="text-secondary">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      <ProjectModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onCreate={handleCreateProject}
      />
    </>
  );
}

export default Projects;
