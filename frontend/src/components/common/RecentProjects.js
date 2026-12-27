
import React from 'react';

function RecentProjects() {
  const projects = [
    {
      name: 'MovieFlux',
      description: 'Movie discovery and exploration platform',
      progress: 75,
      status: 'In Progress',
      color: 'primary'
    },
    {
      name: 'CollegeIQ',
      description: 'Smart college management platform',
      progress: 100,
      status: 'Completed',
      color: 'success'
    },
    {
      name: 'Problem Tracker',
      description: 'Track coding practice and progress',
      progress: 45,
      status: 'In Progress',
      color: 'info'
    }
  ];

  return (
    <div className="card bg-dark border-secondary mt-4">
      <div className="card-header bg-dark border-secondary d-flex justify-content-between align-items-center py-3">
        <h5 className="mb-0 text-white">Recent Projects</h5>
        <button className="btn btn-sm btn-outline-primary">
          View All <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>

      <div className="card-body">
        {projects.map((project, index) => (
          <div
            key={project.name}
            className={index !== projects.length - 1 ? 'mb-4' : ''}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div>
                <h6 className="text-white mb-1">{project.name}</h6>
                <small className="text-secondary">
                  {project.description}
                </small>
              </div>

              <span className={`badge bg-${project.color}`}>
                {project.status}
              </span>
            </div>

            <div className="progress bg-secondary" style={{ height: '6px' }}>
              <div
                className={`progress-bar bg-${project.color}`}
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
        ))}
      </div>
    </div>
  );
}

export default RecentProjects;
