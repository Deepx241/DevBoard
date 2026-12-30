
import React, { useState } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';

import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';
import Projects from './pages/Projects';

// Dashboard page content
function Dashboard({ projects }) {
  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold">Welcome to DevBoard</h2>
        <p className="text-secondary">
          Manage your projects and collaborate with your team.
        </p>
      </div>

      <SummaryCards projects={projects} />

      <div className="row mt-4">
        <div className="col-12 col-xl-6">
          <RecentProjects projects={projects} />
        </div>

        <div className="col-12 col-xl-6">
          <MyTasks />
        </div>
      </div>
    </>
  );
}

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'MovieFlux',
      description: 'Movie discovery and exploration platform',
      status: 'Active',
      progress: 75,
      category: 'Web Development',
      deadline: '2026-12-30'
    },
    {
      id: 2,
      name: 'CollegeIQ',
      description: 'Smart college management platform',
      status: 'Completed',
      progress: 100,
      category: 'Full Stack',
      deadline: '2026-11-20'
    },
    {
      id: 3,
      name: 'Problem Tracker',
      description: 'Track coding practice and progress',
      status: 'Active',
      progress: 45,
      category: 'Productivity',
      deadline: '2027-01-15'
    }
  ]);

  return (
    <BrowserRouter>
      <DashboardLayout>
        <Switch>
          <Route
            exact
            path="/"
            render={() => <Dashboard projects={projects} />}
          />

          <Route
            exact
            path="/projects"
            render={() => (
              <Projects
                projects={projects}
                setProjects={setProjects}
              />
            )}
          />
        </Switch>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;
