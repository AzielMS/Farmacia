// server/db/connection.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "azielmarin1",
  database: process.env.DB_NAME || "farmacia_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Conexión a MySQL establecida correctamente.");
    connection.release();
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error);
  }
}

export default pool;







