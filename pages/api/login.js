import { pool } from "../../lib/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as cookie from "cookie"; 

const SECRET = "MY_SECRET_KEY"; // 

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method not allowed" });

  try {
    const { email, password } = req.body;
    console.log("Login API called with:", req.body);

    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    if (rows.length === 0) return res.status(400).json({ message: "User not found" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: "1h" });

    res.setHeader(
      "Set-Cookie",
      cookie.serialize("token", token, {
        httpOnly: true,
        maxAge: 3600,
        path: "/",
        sameSite: "strict",
      })
    );

    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    console.error("Login API error:", error);
    res.status(500).json({ message: error.message });
  }
}
