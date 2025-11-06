const request = require('supertest');
const app = require('../src/app');
const SensorData = require('../src/models/SensorData');

describe('Sensor Data API', () => {
    beforeEach(async () => {
        await SensorData.deleteMany({});
    });

    it('should add sensor data', async () => {
        const res = await request(app)
            .post('/api/sensors')
            .send({
                temperature: 25,
                humidity: 60,
                timestamp: new Date(),
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('message', 'Sensor data added successfully');
    });

    it('should retrieve sensor data', async () => {
        const sensorData = new SensorData({
            temperature: 25,
            humidity: 60,
            timestamp: new Date(),
        });
        await sensorData.save();

        const res = await request(app).get('/api/sensors');

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('data');
        expect(res.body.data.length).toBeGreaterThan(0);
    });
});