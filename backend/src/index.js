import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import activitiesRoutes from './routes/activities.js';
import insumosRoutes from './routes/insumos.js';
import finanzasRoutes from './routes/finanzas.js';
import personalRoutes from './routes/personal.js';
import authRoutes from './routes/auth.js';
import alertsRoutes from './routes/alerts.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Seguridad: Configurar cabeceras HTTP seguras con Helmet
app.use(helmet());

// Seguridad: Rate limiting para prevenir ataques de fuerza bruta y DDoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Ventana de 15 minutos
  max: process.env.NODE_ENV === 'production' ? 50 : 100, // 50 en producción, 100 en desarrollo
  message: 'Demasiadas peticiones desde esta IP, por favor intente de nuevo en 15 minutos',
  standardHeaders: true, // Retornar info de rate limit en headers `RateLimit-*`
  legacyHeaders: false, // Deshabilitar headers `X-RateLimit-*`
});
app.use(limiter);


// Seguridad: Configuración de CORS
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  'http://localhost:3000', // Desarrollo local
];

const corsOptions = {
  origin: function (origin, callback) {
    // Permitir peticiones sin origin (como mobile apps o Postman)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('No permitido por CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/activities', activitiesRoutes);
app.use('/api/insumos', insumosRoutes);
app.use('/api/finanzas', finanzasRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/alerts', alertsRoutes);

// Ruta base
app.get('/', (req, res) => res.json({ status: 'ok', message: 'API de AgroApp funcionando' }));

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!', details: err.message });
});

// Iniciar servidor
app.listen(port, () => {
  if (process.env.NODE_ENV === 'production') {
    // En producción, usar logger silencioso o archivo
    console.info(`Servidor iniciado en puerto ${port}`);
  } else {
    // En desarrollo, mostrar mensaje
    console.log(`🚀 Servidor escuchando en http://localhost:${port}`);
  }
});
