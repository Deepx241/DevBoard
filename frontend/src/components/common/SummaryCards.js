
import React from 'react';

function SummaryCards() {
  const stats = [
    {
      title: 'Total Projects',
      value: '12',
      icon: 'bi-kanban',
      color: 'primary',
      description: 'Across your workspace'
    },
    {
      title: 'My Tasks',
      value: '24',
      icon: 'bi-list-task',
      color: 'info',
      description: 'Tasks assigned to you'
    },
    {
      title: 'Completed Tasks',
      value: '18',
      icon: 'bi-check-circle',
      color: 'success',
      description: 'Successfully completed'
    },
    {
      title: 'Overdue Tasks',
      value: '3',
      icon: 'bi-clock-history',
      color: 'danger',
      description: 'Tasks past their deadline'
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
