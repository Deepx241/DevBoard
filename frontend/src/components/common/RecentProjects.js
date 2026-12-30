
import React from 'react';

function RecentProjects({ projects }) {
  const getStatusColor = (status) => {
    if (status === 'Completed') return 'success';
    if (status === 'On Hold') return 'warning';
    return 'primary';
  };

  return (
    <div className="card bg-dark border-secondary mt-4">
      <div className="card-header bg-dark border-secondary d-flex justify-content-between align-items-center py-3">
        <h5 className="mb-0 text-white">Recent Projects</h5>
        <button className="btn btn-sm btn-outline-primary">
          View All <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>

      <div className="card-body">
        {projects.length > 0 ? (
          projects.map((project, index) => {
            const color = getStatusColor(project.status);

            return (
              <div
                key={project.id}
                className={
                  index !== projects.length - 1 ? 'mb-4' : ''
                }
              >
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <h6 className="text-white mb-1">
                      {project.name}
                    </h6>
                    <small className="text-secondary">
                      {project.description}
                    </small>
                  </div>

                  <span className={`badge bg-${color}`}>
                    {project.status}
                  </span>
                </div>

                <div
                  className="progress bg-secondary"
                  style={{ height: '6px' }}
                >
                  <div
                    className={`progress-bar bg-${color}`}
                    role="progressbar"
                    style={{ width: `${project.progress}%` }}
                    aria-valuenow={project.progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>

                <small className="text-secondary">
                  {project.progress}% complete
                </small>
              </div>
            );
          })
        ) : (
          <p className="text-secondary mb-0">
            No projects available.
          </p>
        )}
      </div>
    </div>
  );
}

export default RecentProjects;
