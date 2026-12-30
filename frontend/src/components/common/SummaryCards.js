
import React from 'react';

function SummaryCards({ projects }) {
  const totalProjects = projects.length;

  const activeProjects = projects.filter(
    (project) => project.status === 'Active'
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === 'Completed'
  ).length;

  const stats = [
    {
      title: 'Total Projects',
      value: totalProjects,
      icon: 'bi-kanban',
      color: 'primary',
      description: 'Across your workspace'
    },
    {
      title: 'Active Projects',
      value: activeProjects,
      icon: 'bi-activity',
      color: 'info',
      description: 'Currently in progress'
    },
    {
      title: 'Completed Projects',
      value: completedProjects,
      icon: 'bi-check-circle',
      color: 'success',
      description: 'Successfully completed'
    },
    {
      title: 'On Hold Projects',
      value: projects.filter(
        (project) => project.status === 'On Hold'
      ).length,
      icon: 'bi-pause-circle',
      color: 'warning',
      description: 'Temporarily paused'
    }
  ];

  return (
    <div className="row g-3">
      {stats.map((stat, index) => (
        <div className="col-12 col-sm-6 col-xl-3" key={index}>
          <div className="card bg-dark border-secondary h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">{stat.title}</span>

                <i className={`bi ${stat.icon} text-${stat.color} fs-4`}></i>
              </div>

              <h2 className="fw-bold mb-1 text-white">
                {stat.value}
              </h2>

              <small className="text-secondary">
                {stat.description}
              </small>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
