
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { logout, user } = useAuth();
  const history = useHistory();
  const [loggingOut, setLoggingOut] = useState(false);
  const displayName = user?.name || 'Account';
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      history.replace('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark border-bottom border-secondary px-2 py-2">
      <div className="container-fluid flex-nowrap">

        {/* Mobile Sidebar Toggle */}
        <button
          className="btn btn-outline-secondary me-2 d-lg-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebar"
          aria-controls="sidebar"
        >
          <i className="bi bi-list fs-5"></i>
        </button>

        {/* Brand */}
        <a className="navbar-brand fw-bold fs-4 me-auto" href="/">
          Dev<span className="text-primary">Board</span>
        </a>

        {/* Desktop Navigation */}
        <div className="d-none d-lg-flex align-items-center gap-3">

          <button className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-grid me-2"></i>
            My Workspace
            <i className="bi bi-chevron-down ms-2"></i>
          </button>

          <form className="d-flex">
            <input
              className="form-control form-control-sm bg-dark text-white border-secondary"
              type="search"
              placeholder="Search projects and tasks..."
            />
          </form>

          <div className="dropdown">
            <button
              className="btn btn-dark dropdown-toggle d-flex align-items-center"
              data-bs-toggle="dropdown"
            >
              <span className="navbar-avatar me-2">
                {initials}
              </span>
              {displayName}
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item">My Profile</button></li>
              <li><button className="dropdown-item">Settings</button></li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button
                  className="dropdown-item text-danger"
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="d-flex d-lg-none align-items-center gap-2">
          <div className="dropdown">
            <button
              className="btn btn-dark dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <span className="navbar-avatar">{initials}</span>
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li><button className="dropdown-item">My Profile</button></li>
              <li><button className="dropdown-item">Settings</button></li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button
                  className="dropdown-item text-danger"
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
