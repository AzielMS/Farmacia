// server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import pool, { testConnection } from "./db/connection.js";
import authRoutes from "./routes/auth.js";
import productosRoutes from "./routes/productos.js";
import carritoRoutes from "./routes/carrito.js";
import pedidosRoutes from "./routes/pedidos.js";

// Configurar variables de entorno
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Probar conexión al iniciar
testConnection();

// Rutas principales
app.use("/api/auth", authRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/carrito", carritoRoutes);
app.use("/api/pedidos", pedidosRoutes);

// Ruta de prueba DB
app.get("/api/test-db", testConnection);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Servidor corriendo en http://localhost:${PORT}`));
