
import React, { useState, useEffect, useCallback } from 'react';
import {
  BrowserRouter,
  Switch,
  Route,
  Redirect
} from 'react-router-dom';

import Tasks from './pages/Tasks';
import Projects from './pages/Projects';
import Login from './pages/Login';
import Register from './pages/Register';

import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';

import ProtectedRoute from './components/common/ProtectedRoute';
import { AuthProvider, useAuth } from './context/AuthContext';

// Dashboard page
function Dashboard({ projects, taskStats, taskStatsLoading }) {
  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold">Welcome to DevBoard</h2>
        <p className="text-secondary">
          Manage your projects and collaborate with your team.
        </p>
      </div>

      <SummaryCards
        projects={projects}
        taskStats={taskStats}
        taskStatsLoading={taskStatsLoading}
      />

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

// All authenticated application pages
function DashboardApp() {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [taskStats, setTaskStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
  });

  const [taskStatsLoading, setTaskStatsLoading] = useState(true);

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'http://localhost:5000/api/projects',
          { credentials: 'include' }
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
  }, [user]);

  // Fetch task statistics
  const fetchTaskStats = useCallback(async () => {
    try {
      setTaskStatsLoading(true);

      const response = await fetch(
        'http://localhost:5000/api/tasks/stats',
        { credentials: 'include' }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch task statistics');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message || 'Failed to fetch task statistics'
        );
      }

      setTaskStats(data.stats);

    } catch (error) {
      console.error('Error fetching task statistics:', error.message);

    } finally {
      setTaskStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTaskStats();
  }, [fetchTaskStats]);

  return (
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
            render={() => (
              <Dashboard
                projects={projects}
                taskStats={taskStats}
                taskStatsLoading={taskStatsLoading}
              />
            )}
          />

          <Route
            exact
            path="/tasks"
            render={() => (
              <Tasks
                projects={projects}
                onTasksChange={fetchTaskStats}
              />
            )}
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

          <Redirect to="/" />
        </Switch>
      )}
    </DashboardLayout>
  );
}

// Main application
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Switch>

          {/* Public pages */}
          <Route
            exact
            path="/login"
            component={Login}
          />

          <Route
            exact
            path="/register"
            component={Register}
          />

          {/* Protected application */}
          <ProtectedRoute
            path="/"
            component={DashboardApp}
          />

        </Switch>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
