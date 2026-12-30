const express = require('express');
const cors = require('cors');
const path = require('path');

// Load environment variables before importing the database pool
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

// Test PostgreSQL connection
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

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevBoard server running on port ${PORT}`);
});
