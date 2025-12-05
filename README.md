# AgroApp - Sistema de Gestión Agrícola

## 📋 Descripción del Proyecto

Este es un sistema web completo que desarrollé para la gestión integral de actividades agrícolas. La aplicación permite administrar insumos, finanzas, personal y actividades del campo de manera eficiente.

## 🛠️ Tecnologías Utilizadas

**Backend:**
- Node.js con Express
- PostgreSQL como base de datos
- JWT para autenticación
- Bcrypt para seguridad de contraseñas

**Frontend:**
- React.js con Next.js
- CSS moderno con diseño responsivo
- Axios para consumo de API

**Mobile:**
- React Native con Expo
- Aplicación Android nativa

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (v14 o superior)
- PostgreSQL (v12 o superior)
- npm o yarn

### Backend

1. Navegar a la carpeta del backend:
```bash
cd backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno creando un archivo `.env`:
```
PORT=4000
DATABASE_URL=postgresql://agroapp_user:tu_password@localhost:5432/agroapp_db
JWT_SECRET=tu_secreto_seguro
FRONTEND_URL=http://localhost:3000
```

4. Ejecutar las migraciones de base de datos:
```bash
psql -U agroapp_user -d agroapp_db -f ../migrations.sql
```

5. Iniciar el servidor:
```bash
npm start
```

### Frontend

1. Navegar a la carpeta del frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar la aplicación:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Aplicación Móvil

Ver instrucciones detalladas en `AgroAppMobile/README.md`

## 📱 Funcionalidades Principales

- **Autenticación**: Sistema de login y registro seguro
- **Dashboard**: Visualización de KPIs y alertas importantes
- **Gestión de Actividades**: Registro y seguimiento de actividades agrícolas
- **Control de Insumos**: Inventario y alertas de stock bajo
- **Finanzas**: Registro de ingresos y egresos
- **Personal**: Asignación y seguimiento de tareas del equipo

## 📚 Documentación Adicional

- `docs/manual_usuario.md` - Guía de uso de la aplicación
- `docs/api_endpoints.md` - Documentación de endpoints de la API
- `CONFIGURACION.md` - Guía completa de configuración

## 👤 Autor

Manuel - Proyecto de gestión agrícola

## 📄 Licencia

Este proyecto fue desarrollado como parte de mi portafolio personal.