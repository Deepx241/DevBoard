
import React from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';

import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';
import Projects from './pages/Projects';

// Dashboard page content
function Dashboard() {
  return (
    <>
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
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Switch>
          <Route exact path="/" component={Dashboard} />
          <Route exact path="/projects" component={Projects} />
        </Switch>
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;
