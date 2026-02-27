MINI-POS – SISTEMA DE PUNTO DE VENTA--EN DESARROLLO

------------------------------------------------------------

DESCRIPCIÓN

Este proyecto es un sistema básico de punto de venta desarrollado con Node.js, Express y MySQL.

El sistema permite:

- Registrar usuarios
- Iniciar sesión
- Registrar productos
- Consultar productos
- Realizar ventas
- Actualizar automáticamente el stock

La comunicación entre el frontend y el backend se realiza mediante API REST.

------------------------------------------------------------

TECNOLOGÍAS UTILIZADAS

- Node.js
- Express
- MySQL
- mysql2
- cors

------------------------------------------------------------

REQUISITOS

Para poder ejecutar el proyecto se necesita:

- Tener instalado Node.js
- Tener instalado MySQL
- Tener creada una base de datos llamada:

CREATE DATABASE minipos;

Después se deben crear las tablas necesarias usando el archivo database.sql incluido en el proyecto.

------------------------------------------------------------

CONFIGURACIÓN IMPORTANTE

En el archivo server.js se debe modificar la contraseña de MySQL según el equipo donde se ejecute.

Buscar esta parte del código:

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '1234',----------------------------PONER AQUI LA CONTRASEÑA DE MYSQL 
  database: 'minipos'
};


------------------------------------------------------------

CÓMO EJECUTAR EL BACKEND

1. Abrir la terminal dentro de la carpeta minipos-backend.

2. Instalar las dependencias:

npm install

3. Ejecutar el servidor:

node server.js

Si todo está correcto debe aparecer:

Servidor corriendo en http://localhost:3000
Conectado a MySQL correctamente

------------------------------------------------------------

RUTAS PRINCIPALES DEL SISTEMA

Usuarios:
- POST /registro
- POST /login

Productos:
- POST /productos
- GET /productos

Ventas:
- POST /ventas

------------------------------------------------------------

Andrés Stiven Escobar

Evidencia:
GA7-220501096-AA5-EV03

FICHA:2977473