
import React from 'react';
import Navbar from './components/layout/Navbar';

function App() {
  return (
    <div className="min-vh-100 bg-dark text-white">
      <Navbar />

      <main className="container-fluid p-4">
        <h2>Welcome to DevBoard</h2>
        <p className="text-secondary">
          Manage your projects and collaborate with your team.
        </p>
      </main>
    </div>
  );
}

export default App;
