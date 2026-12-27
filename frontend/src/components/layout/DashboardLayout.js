
import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function DashboardLayout({ children }) {
  return (
    <div className="min-vh-100 bg-dark text-white">

      {/* Top navigation */}
      <Navbar />

      {/* Sidebar + Main content */}
      <div className="d-flex">

        <Sidebar />

        <main className="flex-grow-1 p-4">
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
