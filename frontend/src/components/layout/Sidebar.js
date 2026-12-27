
import React from 'react';

function Sidebar() {
  return (
    <aside
      className="offcanvas-lg offcanvas-start bg-dark text-white border-end border-secondary"
      tabIndex="-1"
      id="sidebar"
      aria-labelledby="sidebarLabel"
      style={{ width: '260px' }}
    >
      <div className="offcanvas-header border-bottom border-secondary d-lg-none">
        <h5 className="offcanvas-title" id="sidebarLabel">
          Dev<span className="text-primary">Board</span>
        </h5>

        <button
          type="button"
          className="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>

      <div className="offcanvas-body d-flex flex-column p-3">
        <small className="text-secondary fw-semibold mb-4">
          WORKSPACE
        </small>

        <ul className="nav nav-pills flex-column gap-2">
          <li>
            <button className="nav-link active text-start w-100">
              <i className="bi bi-grid me-3"></i>
              Overview
            </button>
          </li>

          <li>
            <button className="nav-link text-secondary text-start w-100">
              <i className="bi bi-check2-square me-3"></i>
              My Tasks
            </button>
          </li>

          <li>
            <button className="nav-link text-secondary text-start w-100">
              <i className="bi bi-kanban me-3"></i>
              Projects
            </button>
          </li>

          <li>
            <button className="nav-link text-secondary text-start w-100">
              <i className="bi bi-calendar3 me-3"></i>
              Calendar
            </button>
          </li>
        </ul>

        <div className="mt-auto">
          <small className="text-secondary fw-semibold d-block mb-4">
            MANAGEMENT
          </small>

          <ul className="nav nav-pills flex-column gap-2">
            <li>
              <button className="nav-link text-secondary text-start w-100">
                <i className="bi bi-people me-3"></i>
                Team
              </button>
            </li>

            <li>
              <button className="nav-link text-secondary text-start w-100">
                <i className="bi bi-gear me-3"></i>
                Settings
              </button>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
