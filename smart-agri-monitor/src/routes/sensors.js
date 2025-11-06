const express = require('express');
const router = express.Router();
const SensorController = require('../controllers/sensorController');

const sensorController = new SensorController();

// Route to get sensor data
router.get('/data', sensorController.getSensorData);

// Route to add new sensor data
router.post('/data', sensorController.addSensorData);

module.exports = router;