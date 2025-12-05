# AgroApp Mobile - Aplicación Android

## 📱 Sobre esta Aplicación

Desarrollé esta aplicación móvil como complemento del sistema web AgroApp. Permite gestionar todas las operaciones agrícolas directamente desde un dispositivo Android, facilitando el trabajo en campo.

## ✨ Funcionalidades Implementadas

He incluido las siguientes pantallas y módulos:

- **🔐 Login/Registro**: Sistema completo de autenticación de usuarios
- **📊 Dashboard**: Panel principal con KPIs financieros y alertas de stock bajo
- **🌾 Actividades**: Registro y consulta de actividades agrícolas diarias
- **📦 Insumos**: Control de inventario con alertas automáticas
- **💰 Finanzas**: Gestión de ingresos y egresos del negocio
- **👥 Personal**: Asignación y seguimiento de tareas del equipo

## 🚀 Cómo Instalar y Ejecutar

### Paso 1: Instalar Dependencias

Primero, instala todas las dependencias necesarias:

```bash
npm install
```

### Paso 2: Configurar Conexión al Backend

**IMPORTANTE:** Antes de ejecutar la app, debes configurar la IP de tu servidor backend:

1. Abre el archivo `src/services/api.js`
2. En la línea 6, encontrarás: `baseURL: 'http://192.168.1.100:4000/api'`
3. Reemplaza `192.168.1.100` con la IP de tu computadora

**¿Cómo encontrar mi IP?**
- En Windows: Abre CMD y ejecuta `ipconfig`
- Busca "Dirección IPv4" en la sección de tu adaptador WiFi
- Ejemplo: `192.168.1.105`

### Paso 3: Iniciar el Servidor de Desarrollo

```bash
npm start
```

Esto abrirá Expo DevTools en tu navegador.

### Paso 4: Ejecutar en tu Celular

1. Descarga la app **Expo Go** desde Google Play Store
2. Asegúrate de que tu celular y computadora estén en la misma red WiFi
3. Escanea el código QR que aparece en la terminal o navegador
4. La app se cargará automáticamente en tu celular

## 📦 Generar APK para Instalación Directa

Si quieres instalar la app directamente en Android sin usar Expo Go, sigue estos pasos:

```bash
# 1. Instalar Expo Application Services (EAS) CLI
npm install -g eas-cli

# 2. Iniciar sesión en Expo (necesitas crear una cuenta gratis en expo.dev)
eas login

# 3. Configurar el proyecto para builds
eas build:configure

# 4. Construir el APK
eas build --platform android --profile preview
```

El proceso tomará varios minutos. Cuando termine, recibirás un enlace para descargar el APK. Descárgalo, transfiérelo a tu Android e instálalo.

## 🔧 Requisitos Previos

Para que la aplicación funcione correctamente, asegúrate de:

- Tener el backend corriendo en el puerto 4000
- Estar conectado a la misma red WiFi que el servidor
- Haber configurado correctamente las variables de entorno del backend

## 🎨 Características Técnicas

Durante el desarrollo implementé:

- ✅ Sistema de autenticación con tokens JWT
- ✅ Navegación con tabs en la parte inferior
- ✅ Formularios validados para crear registros
- ✅ Listas con funcionalidad pull-to-refresh
- ✅ Estados vacíos con mensajes amigables
- ✅ Botón de logout en todas las pantallas
- ✅ Diseño moderno y responsivo
- ✅ Manejo de errores y estados de carga

## 📝 Notas Importantes

- La aplicación requiere conexión constante al backend para funcionar
- Todos los datos se sincronizan en tiempo real con el servidor
- Asegúrate de estar en la misma red WiFi que el servidor backend
- Si cambias de red, deberás actualizar la IP en `api.js`

## 🐛 Solución de Problemas Comunes

**La app no se conecta al backend:**
- Verifica que la IP en `api.js` sea correcta
- Asegúrate de estar en la misma red WiFi
- Confirma que el backend esté corriendo en el puerto 4000

**Error al escanear el QR:**
- Verifica que Expo Go esté actualizado
- Intenta reiniciar el servidor con `npm start`
- Usa la opción "Tunnel" en lugar de "LAN" si tienes problemas de red

**La app se cierra inesperadamente:**
- Revisa los logs en la terminal
- Verifica que todas las dependencias estén instaladas correctamente
- Intenta limpiar el caché: `expo start -c`

## 🔄 Próximas Mejoras

Planeo agregar en futuras versiones:
- Modo offline con sincronización posterior
- Notificaciones push para alertas importantes
- Gráficos interactivos en el dashboard
- Exportación de reportes en PDF

## 📞 Contacto

Si encuentras algún problema o tienes sugerencias, no dudes en contactarme.

