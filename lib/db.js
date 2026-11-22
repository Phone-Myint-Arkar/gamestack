import mysql from "mysql2/promise";

const globalForMySql = globalThis;

export const pool =
  globalForMySql.boardhubPool ||
  mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_DATABASE || "boardhub",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl:
    process.env.DB_SSL === "true"
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
  });

if (process.env.NODE_ENV !== "production") {
  globalForMySql.boardhubPool = pool;
}

