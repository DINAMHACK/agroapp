import request from 'supertest';
import express from 'express';
import authRoutes from '../src/routes/auth.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

describe('Auth API', () => {
    it('should register a new user', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser_' + Date.now(),
                password: 'password123',
                role: 'Técnico'
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('username');
    });

    it('should fail with short password', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                password: '123'
            });

        expect(res.statusCode).toEqual(400); // Validation error
    });
});
