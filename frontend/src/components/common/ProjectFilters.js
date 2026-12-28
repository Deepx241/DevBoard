
import React from 'react';

function ProjectFilters() {
  return (
    <div className="card bg-dark border-secondary mb-4">
      <div className="card-body">
        <div className="row g-3 align-items-center">

          {/* Search */}
          <div className="col-12 col-lg-6">
            <div className="input-group">
              <span className="input-group-text bg-dark text-secondary border-secondary">
                <i className="bi bi-search"></i>
              </span>

              <input
                type="search"
                className="form-control bg-dark text-white border-secondary"
                placeholder="Search projects..."
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="col-12 col-sm-6 col-lg-3">
            <select className="form-select bg-dark text-white border-secondary">
              <option value="all">All Statuses</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>

          {/* Sort */}
          <div className="col-12 col-sm-6 col-lg-3">
            <select className="form-select bg-dark text-white border-secondary">
              <option value="recent">Recently Updated</option>
              <option value="name">Project Name</option>
              <option value="progress">Progress</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProjectFilters;
