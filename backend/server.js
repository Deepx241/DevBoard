
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// First API route
app.get('/', (req, res) => {
  res.send('Welcome to DevBoard Backend!');
});

// Health-check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'DevBoard backend is running!',
    database: 'Not connected yet'
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevBoard server running on port ${PORT}`);
});
