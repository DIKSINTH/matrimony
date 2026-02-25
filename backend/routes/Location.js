import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* ➕ ADD STATE */
router.post("/", async (req, res) => {
  const { state, districts = [] } = req.body;

  if (!state?.trim())
    return res.status(400).json({ message: "State is required" });

  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [result] = await conn.query("INSERT INTO state (name) VALUES (?)", [
      state.trim(),
    ]);

    if (districts.length) {
      const values = districts.map((d) => [result.insertId, d.trim()]);
      await conn.query("INSERT INTO district (state_id, name) VALUES ?", [
        values,
      ]);
    }

    await conn.commit();
    res.json({ message: "State added successfully" });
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
    SELECT s.id state_id, s.name state_name,
           d.id district_id, d.name district_name
    FROM state s
    LEFT JOIN district d ON s.id = d.state_id
    ORDER BY s.name
  `);

  const map = {};

  rows.forEach((r) => {
    if (!map[r.state_id]) {
      map[r.state_id] = {
        id: r.state_id,
        name: r.state_name,
        districts: [],
      };
    }

    if (r.district_id) {
      map[r.state_id].districts.push({
        id: r.district_id,
        name: r.district_name,
      });
    }
  });

  res.json(Object.values(map));
});

/* 👁 SINGLE */
router.get("/:id", async (req, res) => {
  const [rows] = await db.query(
    `SELECT s.name, d.id districtId, d.name districtName
     FROM state s
     LEFT JOIN district d ON s.id = d.state_id
     WHERE s.id=?`,
    [req.params.id],
  );

  if (!rows.length) return res.status(404).json({ message: "Not found" });

  res.json({
    id: req.params.id,
    name: rows[0].name,
    districts: rows
      .filter((r) => r.districtId)
      .map((r) => ({ id: r.districtId, name: r.districtName })),
  });
});

/* ✏ UPDATE */
router.put("/:id", async (req, res) => {
  const { state, districts = [] } = req.body;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query("UPDATE state SET name=? WHERE id=?", [
      state,
      req.params.id,
    ]);

    await conn.query("DELETE FROM district WHERE state_id=?", [req.params.id]);

    if (districts.length) {
      const values = districts.map((d) => [req.params.id, d]);
      await conn.query("INSERT INTO district (state_id, name) VALUES ?", [
        values,
      ]);
    }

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
