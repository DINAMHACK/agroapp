# Documentación de API - AgroApp

## Introducción

Esta es la documentación de los endpoints que implementé para el backend de AgroApp. La API está construida con Node.js y Express, y utiliza JWT para la autenticación.

**URL Base:** `http://localhost:4000/api`

## 🔐 Autenticación

### Registro de Usuario
```
POST /api/auth/register
```

**Descripción:** Crea una nueva cuenta de usuario en el sistema.

**Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Usuario registrado exitosamente",
  "userId": 1
}
```

### Iniciar Sesión
```
POST /api/auth/login
```

**Descripción:** Autentica un usuario y devuelve un token JWT.

**Body (JSON):**
```json
{
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta Exitosa (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com"
  }
}
```

---

## 🌾 Actividades

> **Nota:** Todos estos endpoints requieren autenticación. Incluye el header: `Authorization: Bearer <token>`

### Crear Actividad
```
POST /api/activities
```

**Descripción:** Registra una nueva actividad agrícola.

**Headers:**
```
Authorization: Bearer <token>
```

**Body (JSON):**
```json
{
  "tipo": "Siembra",
  "fecha": "2024-12-05",
  "descripcion": "Siembra de maíz en lote 3",
  "personalId": 2
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Actividad creada exitosamente",
  "activityId": 15
}
```

### Listar Actividades
```
GET /api/activities
```

**Descripción:** Obtiene todas las actividades del usuario autenticado.

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta Exitosa (200):**
```json
[
  {
    "id": 15,
    "tipo": "Siembra",
    "fecha": "2024-12-05",
    "descripcion": "Siembra de maíz en lote 3",
    "personalNombre": "Carlos López"
  }
]
```

---

## 📦 Insumos

### Registrar Movimiento de Insumo
```
POST /api/insumos
```

**Descripción:** Registra una entrada o salida de insumos del inventario.

**Headers:**
```
Authorization: Bearer <token>
```

**Body (JSON):**
```json
{
  "nombre": "Fertilizante NPK",
  "tipo": "entrada",
  "cantidad": 50,
  "unidad": "kg",
  "notas": "Compra mensual"
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Movimiento registrado exitosamente",
  "insumoId": 8
}
```

### Consultar Stock
```
GET /api/insumos/stock
```

**Descripción:** Obtiene el stock actual de todos los insumos.

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta Exitosa (200):**
```json
[
  {
    "nombre": "Fertilizante NPK",
    "stockTotal": 150,
    "unidad": "kg",
    "stockMinimo": 20
  }
]
```

---

## 💰 Finanzas

### Registrar Transacción
```
POST /api/finanzas
```

**Descripción:** Registra un ingreso o egreso financiero.

**Headers:**
```
Authorization: Bearer <token>
```

**Body (JSON):**
```json
{
  "tipo": "ingreso",
  "monto": 5000,
  "concepto": "Venta de cosecha",
  "fecha": "2024-12-05",
  "categoria": "Ventas"
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Transacción registrada exitosamente",
  "transaccionId": 23
}
```

### Listar Transacciones
```
GET /api/finanzas
```

**Descripción:** Obtiene el historial de transacciones financieras.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters (opcionales):**
- `mes`: Filtrar por mes (1-12)
- `año`: Filtrar por año (ej: 2024)

**Respuesta Exitosa (200):**
```json
[
  {
    "id": 23,
    "tipo": "ingreso",
    "monto": 5000,
    "concepto": "Venta de cosecha",
    "fecha": "2024-12-05",
    "categoria": "Ventas"
  }
]
```

---

## 👥 Personal

### Registrar Personal
```
POST /api/personal
```

**Descripción:** Agrega un nuevo trabajador al sistema.

**Headers:**
```
Authorization: Bearer <token>
```

**Body (JSON):**
```json
{
  "nombre": "Carlos López",
  "rol": "Operario",
  "telefono": "555-1234",
  "salario": 1500
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Personal registrado exitosamente",
  "personalId": 5
}
```

### Listar Personal
```
GET /api/personal
```

**Descripción:** Obtiene la lista de todo el personal registrado.

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta Exitosa (200):**
```json
[
  {
    "id": 5,
    "nombre": "Carlos López",
    "rol": "Operario",
    "telefono": "555-1234",
    "salario": 1500,
    "activo": true
  }
]
```

---

## 🔔 Alertas

### Obtener Alertas de Stock Bajo
```
GET /api/alerts/low-stock
```

**Descripción:** Obtiene los insumos que están por debajo del stock mínimo.

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta Exitosa (200):**
```json
[
  {
    "nombre": "Pesticida Orgánico",
    "stockActual": 5,
    "stockMinimo": 10,
    "unidad": "litros"
  }
]
```

---

## 📝 Códigos de Respuesta

Implementé los siguientes códigos de estado HTTP estándar:

- **200 OK**: Solicitud exitosa
- **201 Created**: Recurso creado exitosamente
- **400 Bad Request**: Datos inválidos o faltantes
- **401 Unauthorized**: Token inválido o faltante
- **404 Not Found**: Recurso no encontrado
- **500 Internal Server Error**: Error del servidor

## 🔒 Seguridad

- Todas las contraseñas se encriptan con bcrypt antes de guardarlas
- Los tokens JWT expiran después de 24 horas
- Implementé validación de datos en todos los endpoints
- Las rutas protegidas requieren un token válido

## 🛠️ Notas Técnicas

- La API acepta y devuelve datos en formato JSON
- Todas las fechas deben estar en formato ISO (YYYY-MM-DD)
- Los montos deben ser números positivos
- El token debe incluirse en el header Authorization con el prefijo "Bearer"
