# AgroApp - Sistema de Gestión Agrícola

## 📋 Descripción del Proyecto

Este es un sistema web completo que desarrollé para la gestión integral de actividades agrícolas. La aplicación permite administrar insumos, finanzas, personal y actividades del campo de manera eficiente.

## 🛠️ Tecnologías Utilizadas

**Backend:**
- Node.js con Express
- MySQL como base de datos
- JWT para autenticación
- Bcrypt para seguridad de contraseñas

**Frontend:**
- React.js
- CSS moderno con diseño responsivo
- Axios para consumo de API

**Mobile:**
- React Native con Expo
- Aplicación Android nativa

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (v14 o superior)
- MySQL (v8 o superior)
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
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=agroapp
JWT_SECRET=tu_secreto_seguro
PORT=4000
```

4. Ejecutar las migraciones de base de datos:
```bash
mysql -u root -p < ../migrations.sql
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
npm start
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

## 👤 Autor

Manuel - Proyecto de gestión agrícola

## 📄 Licencia

Este proyecto fue desarrollado como parte de mi portafolio personal.