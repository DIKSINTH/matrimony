import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query("SELECT * FROM profiles WHERE id = ?", [
      id,
    ]);

    if (!rows.length) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET ALL PROFILES WITH FILTER
router.get("/", async (req, res) => {
  try {
    const {
      search,
      religion,
      minAge,
      maxAge,
      state,
      maritalStatus,
      minSalary,
      maxSalary,
    } = req.query;

    let sql = `
      SELECT id, avatar, name, age, religion, district
      FROM profiles
      WHERE 1=1
    `;

    const values = [];

    if (search) {
      sql += " AND name LIKE ?";
      values.push(`%${search}%`);
    }

    if (religion) {
      sql += " AND religion = ?";
      values.push(religion);
    }

    if (state) {
      sql += " AND state = ?";
      values.push(state);
    }

    if (maritalStatus) {
      sql += " AND marital_status = ?";
      values.push(maritalStatus);
    }

    if (minAge && maxAge) {
      sql += " AND age BETWEEN ? AND ?";
      values.push(minAge, maxAge);
    }

    if (minSalary && maxSalary) {
      sql += " AND salary BETWEEN ? AND ?";
      values.push(minSalary, maxSalary);
    }

    const [rows] = await pool.query(sql, values);

    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
