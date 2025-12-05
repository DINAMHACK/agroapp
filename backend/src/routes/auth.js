import express from 'express';
import db from '../models/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { validate } from '../middleware/validate.js';
import { registerSchema, loginSchema } from '../schemas/authSchema.js';

const router = express.Router();

// Registro de usuarios
router.post('/register', validate(registerSchema), async (req, res) => {
    const { username, password, role } = req.body;

    try {
        const hashed = await bcrypt.hash(password, 10);
        const q = 'INSERT INTO users (username,password,role) VALUES ($1,$2,$3) RETURNING id, username, role';
        const r = await db.query(q, [username, hashed, role || 'Peon']);
        res.json(r.rows[0]);
    } catch (e) {
        res.status(500).json({ error: 'Error al registrar usuario' });
    }
});

// Inicio de sesión
router.post('/login', validate(loginSchema), async (req, res) => {
    const { username, password } = req.body;

    try {
        const q = 'SELECT id, username, password, role FROM users WHERE username=$1';
        const r = await db.query(q, [username]);

        if (r.rows.length === 0) return res.status(401).json({ error: 'Credenciales inválidas' });

        const u = r.rows[0];
        const ok = await bcrypt.compare(password, u.password);

        if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });

        // Generar token JWT
        // Expiración: 4h en producción, 8h en desarrollo
        const tokenExpiration = process.env.NODE_ENV === 'production' ? '4h' : '8h';

        const token = jwt.sign(
            { id: u.id, username: u.username, role: u.role },
            process.env.JWT_SECRET,
            { expiresIn: tokenExpiration }
        );

        res.json({ token, user: { id: u.id, username: u.username, role: u.role } });
    } catch (e) {
        res.status(500).json({ error: 'Error al iniciar sesión' });
    }
});

export default router;
