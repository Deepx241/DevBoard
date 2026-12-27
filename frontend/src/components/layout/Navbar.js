
import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary px-3 py-2">
      <div className="container-fluid">

        {/* Mobile sidebar toggle */}
        <button
          className="btn btn-outline-secondary me-2 d-lg-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebar"
          aria-controls="sidebar"
          aria-label="Open sidebar"
        >
          <i className="bi bi-list fs-5"></i>
        </button>

        <a className="navbar-brand fw-bold fs-4" href="/">
          Dev<span className="text-primary">Board</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <button className="btn btn-outline-secondary btn-sm ms-lg-3 mt-3 mt-lg-0">
            <i className="bi bi-grid me-2"></i>
            My Workspace
            <i className="bi bi-chevron-down ms-2"></i>
          </button>

          <form className="d-flex ms-lg-auto me-lg-3 my-3 my-lg-0">
            <input
              className="form-control form-control-sm bg-dark text-white border-secondary"
              type="search"
              placeholder="Search projects and tasks..."
            />
          </form>

          <button className="btn btn-dark position-relative me-lg-3 mb-2 mb-lg-0">
            <i className="bi bi-bell fs-5"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              3
            </span>
          </button>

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
      </div>
    </nav>
  );
}

export default Navbar;
