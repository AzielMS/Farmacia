import express from "express";
import { pool } from "../db/connection.js";

const router = express.Router();

// Guardar un nuevo pedido
router.post("/", async (req, res) => {
  const { nombre_cliente, email_cliente, total, productos } = req.body;

  try {
    // Insertar el pedido principal
    const [pedidoResult] = await pool.query(
      "INSERT INTO pedidos (nombre_cliente, email_cliente, total) VALUES (?, ?, ?)",
      [nombre_cliente, email_cliente, total]
    );

    const pedidoId = pedidoResult.insertId;

    // Insertar los productos del pedido (ahora con cantidad)
    for (const prod of productos) {
      await pool.query(
        "INSERT INTO detalle_pedidos (pedido_id, producto_id, nombre_producto, precio, cantidad) VALUES (?, ?, ?, ?, ?)",
        [pedidoId, prod.id, prod.nombre, prod.precio, prod.cantidad || 1]
      );
    }

    res.status(201).json({ success: true, message: "Pedido registrado exitosamente" });
  } catch (error) {
    console.error("❌ Error al guardar pedido:", error);
    res.status(500).json({ success: false, message: "Error en el servidor" });
  }
});

export default router;
