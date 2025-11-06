const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const sensorRoutes = require('./routes/sensors');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sensors', sensorRoutes);

// Error handling middleware
app.use(errorHandler);

module.exports = app;