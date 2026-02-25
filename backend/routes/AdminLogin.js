import express from "express";
import db from "../config/db.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    let { Email, Password } = req.body;

    if (!Email || !Password) {
      return res.status(400).json({
        status: "fail",
        message: "Email and password required",
      });
    }

    Email = Email.trim().toLowerCase();
    Password = Password.trim();

    const [rows] = await db.query(
      "SELECT email, password FROM admin WHERE LOWER(email)=? LIMIT 1",
      [Email],
    );

    if (rows.length === 0) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid credentials",
      });
    }

    const admin = rows[0];

    if (Password !== admin.password.trim()) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid credentials",
      });
    }

    // ✅ CREATE TOKEN
    const token = jwt.sign(
      { email: admin.email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    res.json({
      status: "success",
      token,
      user: { email: admin.email },
    });
  } catch (err) {
    console.error("ADMIN LOGIN ERROR:", err.message);
    res.status(500).json({ status: "error" });
  }
});

export default router;
