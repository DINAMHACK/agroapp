# 🌾 AgroApp - Sistema de Gestión Agrícola

<div align="center">

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

**Sistema completo de gestión agrícola con backend robusto, frontend web moderno y aplicación móvil nativa**

[Demo](#-capturas-de-pantalla) • [Características](#-características-principales) • [Instalación](#-instalación) • [Documentación](#-documentación)

</div>

---

## 📋 Descripción

AgroApp es un **sistema integral de gestión agrícola** que desarrollé para optimizar la administración de actividades del campo. La aplicación permite gestionar de manera eficiente:

- 📊 **Finanzas**: Control completo de ingresos y egresos
- 🌱 **Actividades**: Registro y seguimiento de labores agrícolas
- 📦 **Inventario**: Gestión de insumos con alertas de stock bajo
- 👥 **Personal**: Asignación y control de tareas del equipo
- 📱 **Multiplataforma**: Acceso desde web y dispositivos móviles Android

---

## ✨ Características Principales

### 🔐 Seguridad Robusta
- Autenticación JWT con tokens seguros
- Encriptación de contraseñas con bcrypt
- Rate limiting para prevenir ataques DDoS
- Cabeceras HTTP seguras con Helmet
- CORS configurado correctamente

### 📊 Dashboard Interactivo
- KPIs financieros en tiempo real
- Gráficos dinámicos con Chart.js
- Alertas automáticas de stock bajo
- Resumen visual de la actividad agrícola

### 🎨 Diseño Moderno
- Interfaz responsiva y profesional
- Diseño adaptable a cualquier dispositivo
- Experiencia de usuario optimizada
- Animaciones suaves y transiciones

### 📱 Aplicación Móvil
- App nativa para Android con React Native
- Sincronización en tiempo real con el backend
- Interfaz intuitiva y fácil de usar
- Funcionalidad completa offline-ready

---

## 🛠️ Tecnologías Utilizadas

### Backend
```
Node.js + Express.js
PostgreSQL 15
JWT (JSON Web Tokens)
Bcrypt para seguridad
Helmet para headers HTTP
Express Rate Limit
```

### Frontend Web
```
React 18
Next.js 14
Chart.js para gráficos
Tailwind CSS
Heroicons
Axios
```

### Aplicación Móvil
```
React Native
Expo
AsyncStorage
Axios
React Navigation
```

### DevOps
```
Docker + Docker Compose
PostgreSQL containerizado
Variables de entorno
```

---

## 🚀 Instalación

### Requisitos Previos
- Node.js v14 o superior
- PostgreSQL v12 o superior
- npm o yarn
- Git

### Opción 1: Con Docker (Recomendado)

```bash
# 1. Clonar el repositorio
git clone https://github.com/DINAMHACK/agroapp2.0.git
cd agroapp2.0

# 2. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales

# 3. Iniciar con Docker Compose
docker-compose up -d

# 4. Ejecutar migraciones
docker-compose exec backend npm run migrate
```

**¡Listo!** La aplicación estará disponible en:
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- PostgreSQL: localhost:5432

### Opción 2: Instalación Manual

#### Backend

```bash
cd backend
npm install

# Configurar .env
cp .env.example .env
# Edita backend/.env con tus credenciales

# Ejecutar migraciones
psql -U tu_usuario -d agroapp_db -f ../migrations.sql

# Iniciar servidor
npm start
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

#### App Móvil

```bash
cd AgroAppMobile
npm install
npm start
# Escanea el código QR con Expo Go
```

---

## 📱 Capturas de Pantalla

### Dashboard Web
![Dashboard](https://via.placeholder.com/800x400/2e7d32/ffffff?text=Dashboard+con+KPIs+Financieros)

### Gestión de Actividades
![Actividades](https://via.placeholder.com/800x400/1976d2/ffffff?text=Registro+de+Actividades+Agricolas)

### App Móvil
![Mobile App](https://via.placeholder.com/300x600/43853d/ffffff?text=App+Movil+Android)

---

## 🔑 Configuración

### Variables de Entorno

#### Backend (.env)
```env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://usuario:password@localhost:5432/agroapp_db
JWT_SECRET=tu_secret_super_seguro_aqui
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

#### App Móvil
Edita `AgroAppMobile/src/services/api.js`:
```javascript
const DEV_API_URL = 'http://TU_IP:4000/api';
```

---

## 📚 Documentación

### Documentación Completa
- 📖 [Manual de Usuario](docs/manual_usuario.md) - Guía completa de uso
- 🔌 [API Endpoints](docs/api_endpoints.md) - Documentación de la API REST
- ⚙️ [Guía de Configuración](CONFIGURACION.md) - Setup detallado
- 📱 [README App Móvil](AgroAppMobile/README.md) - Instrucciones móvil

### API Endpoints Principales

```http
POST   /api/auth/register      # Registro de usuarios
POST   /api/auth/login         # Inicio de sesión
GET    /api/activities         # Listar actividades
POST   /api/activities         # Crear actividad
GET    /api/insumos/stock      # Consultar stock
POST   /api/insumos            # Registrar movimiento
GET    /api/finanzas           # Historial financiero
POST   /api/finanzas           # Registrar transacción
GET    /api/personal           # Listar tareas
POST   /api/personal           # Crear tarea
GET    /api/alerts             # Obtener alertas
```

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Frontend Web  │────▶│   Backend API   │────▶│   PostgreSQL    │
│   (Next.js)     │     │   (Express)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                               ▲
                               │
                        ┌──────┴──────┐
                        │  App Móvil  │
                        │(React Native)│
                        └─────────────┘
```

### Estructura del Proyecto

```
agroapp/
├── backend/              # API REST con Node.js
│   ├── src/
│   │   ├── routes/      # Endpoints de la API
│   │   ├── middleware/  # Auth, validación, roles
│   │   ├── services/    # Lógica de negocio
│   │   ├── schemas/     # Validación con Joi
│   │   └── models/      # Conexión a BD
│   └── tests/           # Tests unitarios
├── frontend/            # Aplicación web con Next.js
│   └── src/
│       ├── pages/       # Páginas de la app
│       ├── components/  # Componentes reutilizables
│       └── services/    # Cliente API
├── AgroAppMobile/       # App móvil con React Native
│   └── src/
│       ├── screens/     # Pantallas de la app
│       └── services/    # Cliente API
├── docs/                # Documentación
├── migrations.sql       # Schema de base de datos
└── docker-compose.yml   # Configuración Docker
```

---

## 🧪 Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test

# Coverage
npm run test:coverage
```

---

## 🚀 Despliegue en Producción

### Recomendaciones de Hosting

**Backend:**
- Heroku (fácil y rápido)
- DigitalOcean (más control)
- AWS EC2 (escalable)
- Railway (moderno)

**Frontend:**
- Vercel (optimizado para Next.js)
- Netlify (fácil configuración)
- AWS Amplify (integración completa)

**Base de Datos:**
- Heroku Postgres
- AWS RDS
- DigitalOcean Managed Database

### Checklist de Producción

- [ ] Cambiar `JWT_SECRET` a valor aleatorio seguro
- [ ] Actualizar credenciales de base de datos
- [ ] Configurar HTTPS con certificado SSL
- [ ] Actualizar URLs de API en frontend y móvil
- [ ] Configurar variables de entorno de producción
- [ ] Habilitar logs de producción
- [ ] Configurar backups automáticos de BD

---

## 🤝 Contribuir

Si encuentras algún bug o tienes sugerencias:

1. Haz un Fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto fue desarrollado como parte de mi portafolio personal de desarrollo Full Stack.

---

## 👤 Autor

**Manuel**

- GitHub: [@DINAMHACK](https://github.com/DINAMHACK)
- Proyecto: Sistema de Gestión Agrícola Completo
- Stack: Full Stack Developer (Node.js, React, React Native, PostgreSQL)

---

## 🌟 Características Destacadas para Empresas

### ✅ Código Profesional
- Arquitectura escalable y mantenible
- Código limpio y bien documentado
- Comentarios JSDoc en español
- Separación de responsabilidades

### ✅ Seguridad Implementada
- Autenticación JWT robusta
- Protección contra ataques comunes
- Rate limiting configurado
- Validación de datos en backend

### ✅ Buenas Prácticas
- Variables de entorno
- Docker para despliegue
- Código versionado con Git
- Documentación completa

### ✅ Stack Moderno
- Tecnologías actuales y demandadas
- React 18 y Next.js 14
- PostgreSQL como base de datos
- React Native para móvil

---

## 📞 Contacto

¿Interesado en este proyecto o en colaborar?

- 📧 Email: [tu-email@ejemplo.com]
- 💼 LinkedIn: [Tu perfil de LinkedIn]
- 🌐 Portfolio: [Tu sitio web]

---

<div align="center">

**⭐ Si te gusta este proyecto, dale una estrella en GitHub ⭐**

Desarrollado con ❤️ por Manuel

</div>