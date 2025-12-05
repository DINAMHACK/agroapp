# 🚀 Guía de Configuración - AgroApp

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** v14 o superior
- **PostgreSQL** v12 o superior
- **npm** o **yarn**
- **Git**

---

## ⚙️ Configuración Inicial

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/agroapp.git
cd agroapp
```

### 2. Configurar Variables de Entorno

#### Backend

```bash
cd backend
cp .env.example .env
```

Edita el archivo `backend/.env` y configura:

```env
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://tu_usuario:tu_password@localhost:5432/agroapp_db
JWT_SECRET=TU_SECRET_SUPER_SEGURO_AQUI
FRONTEND_URL=http://localhost:3000
```

**⚠️ IMPORTANTE:** 
- Genera un JWT_SECRET seguro con: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
- Usa credenciales diferentes para desarrollo y producción

#### Frontend

```bash
cd ../frontend
```

Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

#### App Móvil

```bash
cd ../AgroAppMobile
```

Edita `src/services/api.js` línea 31:
- Cambia la IP `192.168.1.100` por la IP de tu computadora
- Encuentra tu IP con `ipconfig` (Windows) o `ifconfig` (Mac/Linux)

---

## 🗄️ Configuración de Base de Datos

### Opción 1: PostgreSQL Local

1. Instala PostgreSQL
2. Crea la base de datos:

```bash
psql -U postgres
CREATE DATABASE agroapp_db;
CREATE USER agroapp_user WITH PASSWORD 'tu_password';
GRANT ALL PRIVILEGES ON DATABASE agroapp_db TO agroapp_user;
\q
```

3. Ejecuta las migraciones:

```bash
cd agroapp
psql -U agroapp_user -d agroapp_db -f migrations.sql
```

### Opción 2: Docker Compose (Recomendado)

1. Copia el archivo de variables de entorno:

```bash
cp .env.example .env
```

2. Edita `.env` con tus credenciales

3. Inicia los servicios:

```bash
docker-compose up -d
```

Esto iniciará:
- PostgreSQL en puerto 5432
- Backend en puerto 4000
- Frontend en puerto 3000

---

## 🏃 Ejecutar el Proyecto

### Desarrollo Local (Sin Docker)

#### Backend

```bash
cd backend
npm install
npm start
```

El servidor estará en `http://localhost:4000`

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará en `http://localhost:3000`

#### App Móvil

```bash
cd AgroAppMobile
npm install
npm start
```

Escanea el código QR con Expo Go en tu celular

### Con Docker Compose

```bash
docker-compose up
```

Todos los servicios se iniciarán automáticamente.

---

## 🔒 Configuración de Seguridad para Producción

### 1. Variables de Entorno

**NUNCA** uses estos valores en producción:
- ❌ `JWT_SECRET=supersecretkey`
- ❌ `DB_PASSWORD=agro_pass`
- ❌ `POSTGRES_PASSWORD=agro_pass`

**SÍ** usa:
- ✅ JWT secrets aleatorios de 64+ caracteres
- ✅ Contraseñas seguras (16+ caracteres, letras, números, símbolos)
- ✅ Usuarios de base de datos únicos

### 2. Generar Credenciales Seguras

```bash
# JWT Secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Password segura (PowerShell)
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | ForEach-Object {[char]$_})
```

### 3. Configurar HTTPS

En producción, usa HTTPS:
- Obtén un certificado SSL (Let's Encrypt es gratis)
- Configura Nginx como reverse proxy
- Actualiza las URLs a `https://`

### 4. Actualizar URLs

#### Backend `.env`
```env
NODE_ENV=production
FRONTEND_URL=https://tudominio.com
```

#### Frontend `.env.production`
```env
NEXT_PUBLIC_API_URL=https://api.tudominio.com/api
```

#### App Móvil `src/services/api.js`
```javascript
const PROD_API_URL = 'https://api.tudominio.com/api';
```

---

## 📱 Generar APK de la App Móvil

```bash
cd AgroAppMobile

# Instalar EAS CLI
npm install -g eas-cli

# Login en Expo
eas login

# Configurar build
eas build:configure

# Generar APK
eas build --platform android --profile preview
```

---

## 🧪 Testing

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm test
```

---

## 📦 Despliegue

### Backend

Opciones recomendadas:
- **Heroku**: Fácil y rápido
- **DigitalOcean**: Más control
- **AWS EC2**: Escalable
- **Railway**: Moderno y simple

### Frontend

Opciones recomendadas:
- **Vercel**: Optimizado para Next.js
- **Netlify**: Fácil configuración
- **AWS Amplify**: Integración completa

### Base de Datos

Opciones recomendadas:
- **Heroku Postgres**: Fácil integración
- **AWS RDS**: Escalable y confiable
- **DigitalOcean Managed Database**: Balance precio/calidad

---

## 🔧 Solución de Problemas

### Error de conexión a la base de datos

```bash
# Verifica que PostgreSQL esté corriendo
sudo service postgresql status

# Verifica las credenciales en .env
cat backend/.env
```

### Error de CORS en el frontend

Verifica que `FRONTEND_URL` en `backend/.env` coincida con la URL del frontend.

### App móvil no se conecta al backend

1. Verifica que estés en la misma red WiFi
2. Confirma la IP en `AgroAppMobile/src/services/api.js`
3. Asegúrate de que el backend esté corriendo

---

## 📚 Documentación Adicional

- [Manual de Usuario](docs/manual_usuario.md)
- [Documentación de API](docs/api_endpoints.md)
- [README App Móvil](AgroAppMobile/README.md)

---

## 🤝 Contribuir

Si encuentras algún bug o tienes sugerencias:

1. Crea un issue en GitHub
2. Haz un fork del proyecto
3. Crea una rama con tu feature
4. Envía un pull request

---

## 📄 Licencia

Este proyecto fue desarrollado como parte de mi portafolio personal.

---

## 👤 Autor

**Manuel** - Desarrollador Full Stack

---

## ⚡ Comandos Rápidos

```bash
# Desarrollo completo con Docker
docker-compose up

# Solo backend
cd backend && npm start

# Solo frontend
cd frontend && npm run dev

# App móvil
cd AgroAppMobile && npm start

# Generar JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Ver logs de Docker
docker-compose logs -f

# Reiniciar servicios
docker-compose restart

# Detener todo
docker-compose down
```

---

**¡Listo para desarrollar! 🚀**
