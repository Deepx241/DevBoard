
import React from 'react';

function MyTasks() {
  const tasks = [
    {
      title: 'Complete authentication UI',
      project: 'MovieFlux',
      priority: 'High',
      priorityColor: 'danger',
      dueDate: 'Dec 28, 2026',
      status: 'In Progress',
      statusColor: 'primary'
    },
    {
      title: 'Design dashboard homepage',
      project: 'CollegeIQ',
      priority: 'Medium',
      priorityColor: 'warning',
      dueDate: 'Dec 30, 2026',
      status: 'To Do',
      statusColor: 'secondary'
    },
    {
      title: 'Implement problem filtering',
      project: 'Problem Tracker',
      priority: 'Low',
      priorityColor: 'success',
      dueDate: 'Jan 02, 2027',
      status: 'Review',
      statusColor: 'info'
    }
  ];

  return (
    <div className="card bg-dark border-secondary mt-4">
      <div className="card-header bg-dark border-secondary d-flex justify-content-between align-items-center py-3">
        <h5 className="text-white mb-0">My Tasks</h5>
        <button className="btn btn-sm btn-outline-primary">
          View All <i className="bi bi-arrow-right ms-1"></i>
        </button>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-dark table-hover mb-0 align-middle">
            <thead>
              <tr>
                <th className="ps-3">Task</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th className="pe-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.title}>
                  <td className="ps-3">
                    <div className="text-white">{task.title}</div>
                    <small className="text-secondary">
                      {task.project}
                    </small>
                  </td>

                  <td>
                    <span className={`badge bg-${task.priorityColor}`}>
                      {task.priority}
                    </span>
                  </td>

                  <td className="text-secondary">{task.dueDate}</td>

                  <td className="pe-3">
                    <span className={`badge bg-${task.statusColor}`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyTasks;
