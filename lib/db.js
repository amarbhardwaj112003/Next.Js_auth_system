// lib/db.js
import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "127.0.0.1",          // or "localhost"
  user: "root",               // your MySQL user
  password: "mysqlAdmin@112003",   // your MySQL password
  database: "auth_db",        // ✅ must match your DB
  port: 3306,                 // MySQL classic port
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
