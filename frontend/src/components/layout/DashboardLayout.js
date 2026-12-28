
import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function DashboardLayout({ children }) {
  return (
    <div className="min-vh-100 bg-dark text-white">
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <main className="flex-grow-1 p-3 p-md-4 min-vh-100">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
