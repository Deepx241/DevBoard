
import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary px-3 py-2">
      <div className="container-fluid">

        {/* Brand */}
        <a className="navbar-brand fw-bold fs-4" href="/">
          Dev<span className="text-primary">Board</span>
        </a>

        {/* Workspace selector */}
        <button className="btn btn-outline-secondary btn-sm ms-3">
          <i className="bi bi-grid me-2"></i>
          My Workspace
          <i className="bi bi-chevron-down ms-2"></i>
        </button>

        {/* Search */}
        <form className="d-flex ms-auto me-3" role="search">
          <input
            className="form-control form-control-sm bg-dark text-white border-secondary"
            type="search"
            placeholder="Search projects and tasks..."
          />
        </form>

        {/* Notifications */}
        <button className="btn btn-dark position-relative me-3">
          <i className="bi bi-bell fs-5"></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            3
          </span>
        </button>

        {/* Profile */}
        <div className="dropdown">
          <button
            className="btn btn-dark dropdown-toggle d-flex align-items-center"
            data-bs-toggle="dropdown"
          >
            <span className="badge rounded-circle bg-primary p-2 me-2">
              D
            </span>
            Deep
          </button>

          <ul className="dropdown-menu dropdown-menu-end">
            <li><button className="dropdown-item">My Profile</button></li>
            <li><button className="dropdown-item">Settings</button></li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button className="dropdown-item text-danger">Logout</button>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
