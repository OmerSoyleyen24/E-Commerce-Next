import mysql, { Pool, PoolConnection } from "mysql2";
import dotenv from "dotenv";

// .env dosyasını yükle
dotenv.config();

var dbPool: Pool;

function initDbPool() {
  dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || "3306"),
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  });
}

function getDbConnection(): Promise<PoolConnection> {
  return new Promise((resolve, reject) => {
    if (!dbPool) {
      return reject(new Error("Database pool is not initialized."));
    }
    dbPool.getConnection((err, connection) => {
      if (err) reject(err);
      else resolve(connection);
    });
  });
}

export { initDbPool, getDbConnection };