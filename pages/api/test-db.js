import { pool } from "../../lib/db";

export default async function handler(req, res) {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    res.status(200).json({ message: "DB connected!", time: rows[0].now });
  } catch (error) {
    console.error("DB connection error:", error);
    res.status(500).json({ message: error.message });
  }
}
