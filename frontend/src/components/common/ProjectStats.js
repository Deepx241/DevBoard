
import React from 'react';

function ProjectStats() {
  const stats = [
    {
      title: 'Total Projects',
      value: '12',
      icon: 'bi-kanban',
      color: 'primary'
    },
    {
      title: 'In Progress',
      value: '5',
      icon: 'bi-arrow-repeat',
      color: 'info'
    },
    {
      title: 'Completed',
      value: '7',
      icon: 'bi-check-circle',
      color: 'success'
    },
    {
      title: 'On Hold',
      value: '2',
      icon: 'bi-pause-circle',
      color: 'warning'
    }
  ];

  return (
    <div className="row g-3 mb-4">
      {stats.map((stat) => (
        <div className="col-12 col-sm-6 col-xl-3" key={stat.title}>
          <div className="card bg-dark border-secondary h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="text-secondary">{stat.title}</span>

                <i className={`bi ${stat.icon} text-${stat.color} fs-4`}></i>
              </div>

              <h3 className="text-white fw-bold mb-0">{stat.value}</h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProjectStats;
