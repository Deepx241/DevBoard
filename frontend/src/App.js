import React, { useState, useEffect } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Tasks from './pages/Tasks';
import TaskModal from './components/common/TaskModal';
import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';
import Projects from './pages/Projects';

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
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch projects from backend
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/projects'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }

        const data = await response.json();

        setProjects(data.projects);

      } catch (error) {
        console.error('Error fetching projects:', error.message);
        setError('Unable to load projects. Please try again.');

      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <BrowserRouter>
      <DashboardLayout>
        {loading ? (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading projects...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger mt-3">
            {error}
          </div>
        ) : (
          <Switch>
            <Route
              exact
              path="/"
              render={() => <Dashboard projects={projects} />}
            />
            <Route
              exact
              path="/tasks"
              render={() => <Tasks projects={projects} />}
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
        )}
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;