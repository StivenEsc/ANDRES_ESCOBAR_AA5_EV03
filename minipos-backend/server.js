const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


// CONFIGURACIÓN BASE DE DATOS


const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'minipos'
};


const db = mysql.createConnection(dbConfig);

db.connect((err) => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('Conectado a MySQL correctamente');
});


// MODULO REGISTRO


app.post('/registro', (req, res) => {
  const { nombre, usuario, contraseña } = req.body;

  const sql = "INSERT INTO usuarios (nombre, usuario, contraseña) VALUES (?, ?, ?)";
  db.query(sql, [nombre, usuario, contraseña], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error al registrar" });
    }
    res.json({ mensaje: "Usuario registrado correctamente" });
  });
});

// MODULO LOGIN


app.post('/login', (req, res) => {
  const { usuario, contraseña } = req.body;

  const sql = "SELECT * FROM usuarios WHERE usuario = ? AND contraseña = ?";
  db.query(sql, [usuario, contraseña], (err, results) => {
    if (results.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

// MODULO PRODUCTOS


app.post('/productos', (req, res) => {
  const { nombre, precio, stock } = req.body;

  const sql = "INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)";
  db.query(sql, [nombre, precio, stock], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error creando producto" });
    }
    res.json({ mensaje: "Producto creado" });
  });
});

app.get('/productos', (req, res) => {
  db.query("SELECT * FROM productos", (err, results) => {
    res.json(results);
  });
});

// =============================
// MODULO VENTAS
// =============================

app.post('/ventas', (req, res) => {
  const { producto_id, cantidad } = req.body;

  db.query("SELECT * FROM productos WHERE id = ?", [producto_id], (err, results) => {

    if (results.length === 0) {
      return res.json({ error: "Producto no existe" });
    }

    const producto = results[0];

    if (producto.stock < cantidad) {
      return res.json({ error: "Stock insuficiente" });
    }

    const total = producto.precio * cantidad;
    const nuevoStock = producto.stock - cantidad;

    db.query(
      "INSERT INTO ventas (producto_id, cantidad, total) VALUES (?, ?, ?)",
      [producto_id, cantidad, total]
    );

    db.query(
      "UPDATE productos SET stock = ? WHERE id = ?",
      [nuevoStock, producto_id]
    );

    res.json({ mensaje: "Venta realizada correctamente" });
  });
});

// =============================

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});