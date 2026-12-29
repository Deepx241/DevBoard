
import React from 'react';

function ProjectFilters({
  search,
  setSearch,
  status,
  setStatus,
  sortBy,
  setSortBy
}) {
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="col-12 col-sm-6 col-lg-3">
            <select
              className="form-select bg-dark text-white border-secondary"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on-hold">On Hold</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="col-12 col-sm-6 col-lg-3">
            <select
              className="form-select bg-dark text-white border-secondary"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default Order</option>
              <option value="name">Project Name (A-Z)</option>
              <option value="progress">Highest Progress</option>
            </select>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProjectFilters;
