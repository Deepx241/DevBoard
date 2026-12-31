
import React, { useEffect, useMemo, useState } from "react";
import TaskModal from "../components/common/TaskModal";

const API_URL = "http://localhost:5000/api";

const Tasks = ({ projects = [], onTasksChange }) => {
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Fetch tasks from PostgreSQL through Express
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/tasks`, {
        credentials: "include",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks");
      }

      setTasks(data.tasks || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError(err.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create or update task
  const handleSaveTask = async (taskData) => {
    try {
      const isEditing = Boolean(editingTask);

      const url = isEditing
        ? `${API_URL}/tasks/${editingTask.id}`
        : `${API_URL}/tasks`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save task");
      }

      await fetchTasks();

      // Refresh Dashboard statistics
      if (onTasksChange) {
        await onTasksChange();
      }

      setShowModal(false);
      setEditingTask(null);
    } catch (err) {
      console.error("Error saving task:", err);
      alert(err.message || "Unable to save task");
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );

      // Refresh Dashboard statistics
      if (onTasksChange) {
        await onTasksChange();
      }
    } catch (err) {
      console.error("Error deleting task:", err);
      alert(err.message || "Unable to delete task");
    }
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter]);

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "text-danger";
      case "Medium":
        return "text-warning";
      case "Low":
        return "text-success";
      default:
        return "text-light";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-success";
      case "In Progress":
        return "bg-primary";
      case "Pending":
        return "bg-secondary";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="container-fluid py-4 text-light">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Tasks</h2>
          <p className="text-secondary mb-0">
            Organize and track your work in one place.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleCreateTask}
        >
          + Create Task
        </button>
      </div>

      <div className="row g-3 mb-4">
        {[
          { label: "Pending", value: pendingTasks },
          { label: "In Progress", value: inProgressTasks },
          { label: "Completed", value: completedTasks },
        ].map((item) => (
          <div className="col-md-4" key={item.label}>
            <div
              className="card p-3 h-100"
              style={{
                backgroundColor: "#292e32",
                color: "#f1f5f9",
                borderColor: "#495057",
              }}
            >
              <p className="text-secondary mb-1">{item.label}</p>
              <h3 className="fw-bold mb-0">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div
        className="card p-3 mb-4"
        style={{
          backgroundColor: "#292e32",
          borderColor: "#495057",
        }}
      >
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control bg-dark text-light border-secondary"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select bg-dark text-light border-secondary"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="col-md-4">
            <select
              className="form-select bg-dark text-light border-secondary"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
      </div>

      <div
        className="card p-3"
        style={{
          backgroundColor: "#292e32",
          color: "#f1f5f9",
          borderColor: "#495057",
        }}
      >
        <h5 className="fw-bold mb-3">All Tasks</h5>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" />
            <p className="text-secondary mt-2">Loading tasks...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger">
            {error}
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={fetchTasks}
            >
              Retry
            </button>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-5">
            <h5>No tasks found</h5>
            <p className="text-secondary mb-0">
              Create a task or change your filters.
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Project</th>
                  <th>Priority</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <strong>{task.title}</strong>
                      <div className="text-secondary small">
                        {task.description}
                      </div>
                    </td>

                    <td>{task.project_name || "Standalone"}</td>

                    <td>
                      <span className={getPriorityClass(task.priority)}>
                        {task.priority}
                      </span>
                    </td>

                    <td>
                      {task.due_date
                        ? String(task.due_date).slice(0, 10)
                        : "Not set"}
                    </td>

                    <td>
                      <span
                        className={`badge ${getStatusClass(task.status)}`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEditTask(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          projects={projects}
          onSave={handleSaveTask}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default Tasks;
