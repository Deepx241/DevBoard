
const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '.env')
});

const pool = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to DevBoard Backend!');
});

// Health-check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'DevBoard backend is running!'
  });
});

///////////// Test PostgreSQL connection
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT NOW() AS current_time, current_database() AS database'
    );

    res.status(200).json({
      success: true,
      message: 'PostgreSQL connected successfully!',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Database connection failed:', error.message);

    res.status(500).json({
      success: false,
      message: 'Database connection failed'
    });
  }
});

/////////////////// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM projects ORDER BY id ASC'
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      projects: result.rows
    });
  } catch (error) {
    console.error('Error fetching projects:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects'
    });
  }
});

//////////// Get a single project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM projects WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      project: result.rows[0]
    });

  } catch (error) {
    console.error('Error fetching project:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch project'
    });
  }
});

//////////////// Create a new project
app.post('/api/projects', async (req, res) => {
  try {
    const {
      name,
      description,
      status,
      progress,
      category,
      deadline
    } = req.body;

    // Validate required field
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Project name is required'
      });
    }

////////// Insert project into PostgreSQL
    const result = await pool.query(
      `INSERT INTO projects
        (name, description, status, progress, category, deadline)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        name.trim(),
        description || null,
        status || 'Active',
        progress ?? 0,
        category || null,
        deadline || null
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project: result.rows[0]
    });

  } catch (error) {
    console.error('Error creating project:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to create project'
    });
  }
});

//////////// Update an existing project
app.put('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      status,
      progress,
      category,
      deadline
    } = req.body;

    // Validate project name
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Project name is required'
      });
    }

    const result = await pool.query(
      `UPDATE projects
       SET
         name = $1,
         description = $2,
         status = $3,
         progress = $4,
         category = $5,
         deadline = $6
       WHERE id = $7
       RETURNING *`,
      [
        name.trim(),
        description || null,
        status || 'Active',
        progress ?? 0,
        category || null,
        deadline || null,
        id
      ]
    );

    // Check whether the project exists
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      project: result.rows[0]
    });

  } catch (error) {
    console.error('Error updating project:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to update project'
    });
  }
});

/////////// Delete an existing project
app.delete('/api/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Delete project from PostgreSQL
    const result = await pool.query(
      `DELETE FROM projects
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    // Check whether project exists
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
      project: result.rows[0]
    });

  } catch (error) {
    console.error('Error deleting project:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to delete project'
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevBoard server running on port ${PORT}`);
});
