// index.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5002;

// Connect to the database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Use routes
app.use('/api/penduduk', require('./routes/pendudukRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));
app.use('/api/lokasi', require('./routes/lokasiRoutes'));
app.use('/api/anggaran', require('./routes/anggaranRoutes'));

// Basic route to check if server is running
app.get('/', (req, res) => {
  res.send('Nagari Metrics Backend API is running!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
