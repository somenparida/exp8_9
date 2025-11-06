const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/user.model');

describe('Authentication Tests', () => {
    beforeAll(async () => {
        await User.deleteMany({});
    });

    afterAll(async () => {
        await User.deleteMany({});
    });

    describe('POST /api/auth/register', () => {
        it('should register a new user', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    email: 'testuser@example.com'
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('message', 'User registered successfully');
        });

        it('should not register a user with existing username', async () => {
            await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    email: 'testuser@example.com'
                });

            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser',
                    password: 'newpassword',
                    email: 'newuser@example.com'
                });
            expect(res.statusCode).toEqual(400);
            expect(res.body).toHaveProperty('message', 'Username already exists');
        });
    });

    describe('POST /api/auth/login', () => {
        it('should login an existing user', async () => {
            await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser',
                    password: 'testpassword',
                    email: 'testuser@example.com'
                });

            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    username: 'testuser',
                    password: 'testpassword'
                });
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('token');
        });

        it('should not login with incorrect password', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    username: 'testuser',
                    password: 'wrongpassword'
                });
            expect(res.statusCode).toEqual(401);
            expect(res.body).toHaveProperty('message', 'Invalid credentials');
        });
    });
});