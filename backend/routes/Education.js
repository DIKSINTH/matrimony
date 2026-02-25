import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* ➕ ADD EDUCATION */
router.post("/", async (req, res) => {
  const { education } = req.body;

  if (!education?.trim())
    return res.status(400).json({ message: "Education is required" });

  try {
    await db.query("INSERT INTO education (name) VALUES (?)", [
      education.trim(),
    ]);

    res.json({ message: "Education added successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* 👀 VIEW ALL */
router.get("/view", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM education ORDER BY name");
  res.json(rows);
});

/* 👁 SINGLE */
router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM education WHERE id=?", [
    req.params.id,
  ]);

  if (!rows.length) return res.status(404).json({ message: "Not found" });

  res.json(rows[0]);
});

/* ✏ UPDATE */
router.put("/:id", async (req, res) => {
  const { education } = req.body;

  try {
    await db.query("UPDATE education SET name=? WHERE id=?", [
      education,
      req.params.id,
    ]);

    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
