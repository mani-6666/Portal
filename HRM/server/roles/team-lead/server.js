const express = require('express');
// const axios = require("axios");
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { dbConnect } = require('./config/db');

const taskRoutes = require('./routes/tasks');
const workReportRoutes = require('./routes/workReports');
const dashboard = require('./routes/Dashboard');
const overview = require('./routes/overview');
const events = require('./routes/events');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
 
// Routes
app.use('/api/dashboard', dashboard);
app.use('/api/meetings', dashboard);
app.use('/api/overview', overview);
app.use('/api/events', events);
app.use('/api/tasks', taskRoutes);
app.use('/api/work-reports', workReportRoutes);
 

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: "Team Lead API",
    version: "1.0.0",
    endpoints: {
      dashboard: "/api/dashboard/dashboard",
      overview: "/api/overview",
      events: "/api/events",
      tasks: "/api/tasks",
      workReports: "/api/work-reports",
      meetings: "/api/meetings"
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const start = async () => {
  await dbConnect();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoints available at http://localhost:${PORT}/api`);
  });
};

start();

module.exports = app;

