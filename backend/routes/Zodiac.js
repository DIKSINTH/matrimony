import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* ➕ ADD ZODIAC */
router.post("/", async (req, res) => {
  const { zodiac, stars = [] } = req.body;

  if (!zodiac?.trim())
    return res.status(400).json({ message: "Zodiac required" });

  if (stars.length !== 3)
    return res
      .status(400)
      .json({ message: "Each zodiac must have exactly 3 stars" });

  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [result] = await conn.query("INSERT INTO zodiac (name) VALUES (?)", [
      zodiac.trim(),
    ]);

    const values = stars.map((s) => [result.insertId, s.trim()]);

    await conn.query("INSERT INTO star (zodiac_id, name) VALUES ?", [values]);

    await conn.commit();
    res.json({ message: "Zodiac added successfully" });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: err.message });
  } finally {
    conn.release();
  }
});

/* 👀 VIEW */
router.get("/view", async (req, res) => {
  const [rows] = await db.query(`
    SELECT z.id zodiac_id, z.name zodiac_name,
           s.id star_id, s.name star_name
    FROM zodiac z
    LEFT JOIN star s ON z.id = s.zodiac_id
    ORDER BY z.name
  `);

  const map = {};

  rows.forEach((r) => {
    if (!map[r.zodiac_id]) {
      map[r.zodiac_id] = {
        id: r.zodiac_id,
        name: r.zodiac_name,
        stars: [],
      };
    }

    if (r.star_id) {
      map[r.zodiac_id].stars.push({
        id: r.star_id,
        name: r.star_name,
      });
    }
  });

  res.json(Object.values(map));
});

/* 👁 SINGLE */
router.get("/:id", async (req, res) => {
  const [rows] = await db.query(
    `SELECT z.name, s.id starId, s.name starName
     FROM zodiac z
     LEFT JOIN star s ON z.id = s.zodiac_id
     WHERE z.id=?`,
    [req.params.id],
  );

  if (!rows.length) return res.status(404).json({ message: "Not found" });

  res.json({
    id: req.params.id,
    name: rows[0].name,
    stars: rows
      .filter((r) => r.starId)
      .map((r) => ({ id: r.starId, name: r.starName })),
  });
});

/* ✏ UPDATE */
router.put("/:id", async (req, res) => {
  const { zodiac, stars = [] } = req.body;

  if (stars.length !== 3)
    return res
      .status(400)
      .json({ message: "Each zodiac must have exactly 3 stars" });

  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query("UPDATE zodiac SET name=? WHERE id=?", [
      zodiac,
      req.params.id,
    ]);

    await conn.query("DELETE FROM star WHERE zodiac_id=?", [req.params.id]);

    const values = stars.map((s) => [req.params.id, s.trim()]);

    await conn.query("INSERT INTO star (zodiac_id, name) VALUES ?", [values]);

    await conn.commit();
    res.json({ message: "Updated successfully" });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: err.message });
  } finally {
    conn.release();
  }
});

export default router;
