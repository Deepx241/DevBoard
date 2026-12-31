import React, { useEffect, useState } from 'react';

const initialFormData = {
  name: '',
  description: '',
  category: '',
  status: 'Active',
  deadline: ''
};

function ProjectModal({
  show,
  onClose,
  onCreate,
  editingProject,
  onUpdate
}) {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Populate form when editing, otherwise reset it
  useEffect(() => {
    if (editingProject) {
      setFormData({
        name: editingProject.name || '',
        description: editingProject.description || '',
        category: editingProject.category || '',
        status: editingProject.status || 'Active',
        deadline: editingProject.deadline
          ? String(editingProject.deadline).slice(0, 10)
          : ''
      });
    } else {
      setFormData(initialFormData);
    }

    setSubmitError('');
  }, [editingProject, show]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (editingProject) {
        await onUpdate({
          ...editingProject,
          ...formData
        });
      } else {
        await onCreate({
          ...formData,
          progress: 0
        });
      }

      setFormData(initialFormData);
      onClose();

    } catch (error) {
      setSubmitError(error.message || 'Something went wrong');

    } finally {
      setIsSubmitting(false);
    }
  };

  if (!show) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-white border border-secondary">

            {/* Modal Header */}
            <div className="modal-header border-secondary">
              <h5 className="modal-title fw-bold">
                {editingProject ? 'Edit Project' : 'Create New Project'}
              </h5>

              <button
                type="button"
                className="btn-close btn-close-white"
                onClick={onClose}
                aria-label="Close"
                disabled={isSubmitting}
              ></button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit}>
              <div className="modal-body">

                {submitError && (
                  <div className="alert alert-danger">
                    {submitError}
                  </div>
                )}

                {/* Project Name */}
                <div className="mb-3">
                  <label className="form-label">Project Name</label>

                  <input
                    type="text"
                    className="form-control bg-dark text-white border-secondary"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter project name"
                    required
                  />
                </div>

                {/* Description */}
                <div className="mb-3">
                  <label className="form-label">Description</label>

                  <textarea
                    className="form-control bg-dark text-white border-secondary"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your project"
                    rows="3"
                  ></textarea>
                </div>

                {/* Category */}
                <div className="mb-3">
                  <label className="form-label">Category</label>

                  <input
                    type="text"
                    className="form-control bg-dark text-white border-secondary"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g. Web Development"
                  />
                </div>

                {/* Status */}
                <div className="mb-3">
                  <label className="form-label">Status</label>

                  <select
                    className="form-select bg-dark text-white border-secondary"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>

                {/* Deadline */}
                <div className="mb-3">
                  <label className="form-label">Deadline</label>

                  <input
                    type="date"
                    className="form-control bg-dark text-white border-secondary"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                  />
                </div>

              </div>

              {/* Modal Footer */}
              <div className="modal-footer border-secondary">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? 'Saving...'
                    : editingProject
                    ? 'Save Changes'
                    : 'Create Project'}
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show"></div>
    </>
  );
}

export default ProjectModal;