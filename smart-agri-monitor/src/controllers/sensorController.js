exports.SensorController = class SensorController {
    constructor(sensorService) {
        this.sensorService = sensorService;
    }

    async getSensorData(req, res) {
        try {
            const data = await this.sensorService.fetchSensorData();
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving sensor data', error });
        }
    }

    async addSensorData(req, res) {
        try {
            const sensorData = req.body;
            const newSensorData = await this.sensorService.saveSensorData(sensorData);
            res.status(201).json(newSensorData);
        } catch (error) {
            res.status(500).json({ message: 'Error saving sensor data', error });
        }
    }
};