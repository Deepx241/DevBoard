
import React, { useEffect, useState } from 'react';

function MyTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/tasks', {
          credentials: 'include'
        });
        if (!response.ok) return;
        const data = await response.json();
        setTasks((data.tasks || []).slice(0, 3));
      } catch (error) {
        console.error('Error fetching dashboard tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  const getPriorityColor = (priority) => ({
    High: 'danger',
    Medium: 'warning',
    Low: 'success'
  }[priority] || 'secondary');

  const getStatusColor = (status) => ({
    'In Progress': 'primary',
    Pending: 'secondary',
    Completed: 'success'
  }[status] || 'secondary');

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
                <tr key={task.id}>
                  <td className="ps-3">
                    <div className="text-white">{task.title}</div>
                    <small className="text-secondary">
                      {task.project_name || 'Standalone'}
                    </small>
                  </td>

                  <td>
                    <span className={`badge bg-${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>

                  <td className="text-secondary">
                    {task.due_date ? String(task.due_date).slice(0, 10) : 'Not set'}
                  </td>

                  <td className="pe-3">
                    <span className={`badge bg-${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-secondary py-3">
                    No tasks yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyTasks;
