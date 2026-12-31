
import React, { useEffect, useState } from "react";

const TaskModal = ({ task, projects = [], onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: "",
    projectId: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "Pending",
        priority: task.priority || "Medium",
        dueDate: task.due_date
          ? String(task.due_date).slice(0, 10)
          : "",
        projectId: task.project_id
          ? String(task.project_id)
          : "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: "",
        projectId: "",
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        ...formData,
        title: formData.title.trim(),
        projectId: formData.projectId
          ? Number(formData.projectId)
          : null,
      });
    } catch (err) {
      setError(err.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div
          className="modal-content bg-dark text-light border-secondary"
        >
          <div className="modal-header border-secondary">
            <h5 className="modal-title">
              {task ? "Edit Task" : "Create Task"}
            </h5>

            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              disabled={saving}
            />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">Task Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control bg-dark text-light border-secondary"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter task title"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-control bg-dark text-light border-secondary"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter task description"
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Status</label>
                  <select
                    name="status"
                    className="form-select bg-dark text-light border-secondary"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Priority</label>
                  <select
                    name="priority"
                    className="form-select bg-dark text-light border-secondary"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="mb-3 mt-3">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  name="dueDate"
                  className="form-control bg-dark text-light border-secondary"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Associated Project (Optional)
                </label>

                <select
                  name="projectId"
                  className="form-select bg-dark text-light border-secondary"
                  value={formData.projectId}
                  onChange={handleChange}
                >
                  <option value="">Standalone task</option>

                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-footer border-secondary">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : task
                    ? "Update Task"
                    : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
