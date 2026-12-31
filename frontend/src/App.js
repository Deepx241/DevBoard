
import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Tasks from './pages/Tasks';
import DashboardLayout from './components/layout/DashboardLayout';
import SummaryCards from './components/common/SummaryCards';
import RecentProjects from './components/common/RecentProjects';
import MyTasks from './components/common/MyTasks';
import Projects from './pages/Projects';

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

function App() {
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

  // Reusable function to fetch task statistics
  const fetchTaskStats = useCallback(async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/tasks/stats'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch task statistics');
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch task statistics');
      }

      setTaskStats(data.stats);

    } catch (error) {
      console.error('Error fetching task statistics:', error.message);

    } finally {
      setTaskStatsLoading(false);
    }
  }, []);

  // Fetch statistics when App first loads
  useEffect(() => {
    fetchTaskStats();
  }, [fetchTaskStats]);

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
          </Switch>
        )}
      </DashboardLayout>
    </BrowserRouter>
  );
}

export default App;
