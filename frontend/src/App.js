
import React from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';

function App() {
  return (
    <DashboardLayout>
      <div className="mb-4">
        <h2 className="fw-bold">Welcome to DevBoard</h2>
        <p className="text-secondary">
          Manage your projects and collaborate with your team.
        </p>
      </div>

      <SummaryCards />

      <div className="row mt-4">
        <div className="col-12 col-xl-6">
          <RecentProjects />
        </div>

        <div className="col-12 col-xl-6">
          <MyTasks />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default App;
