import express from "express";
import db from "../config/db.js";

const router = express.Router();

/* ➕ ADD CASTE */
router.post("/", async (req, res) => {
  const { caste, subCastes = [] } = req.body;

  if (!caste?.trim())
    return res.status(400).json({ message: "Caste is required" });

  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    const [result] = await conn.query("INSERT INTO caste (name) VALUES (?)", [
      caste.trim(),
    ]);

    if (subCastes.length) {
      const values = subCastes.map((s) => [result.insertId, s.trim()]);
      await conn.query("INSERT INTO subcaste (caste_id, name) VALUES ?", [
        values,
      ]);
    }

    await conn.commit();
    res.json({ message: "Caste added successfully" });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: err.message });
  } finally {
    conn.release();
  }
});

/* 👀 VIEW ALL */
router.get("/view", async (req, res) => {
  const [rows] = await db.query(`
    SELECT c.id caste_id, c.name caste_name,
           s.id sub_id, s.name sub_name
    FROM caste c
    LEFT JOIN subcaste s ON c.id = s.caste_id
    ORDER BY c.name
  `);

  const map = {};

  rows.forEach((r) => {
    if (!map[r.caste_id]) {
      map[r.caste_id] = {
        id: r.caste_id,
        name: r.caste_name,
        subCastes: [],
      };
    }

    if (r.sub_id) {
      map[r.caste_id].subCastes.push({
        id: r.sub_id,
        name: r.sub_name,
      });
    }
  });

  res.json(Object.values(map));
});

/* 👁 SINGLE */
router.get("/:id", async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.name, s.id subId, s.name subName
     FROM caste c
     LEFT JOIN subcaste s ON c.id = s.caste_id
     WHERE c.id=?`,
    [req.params.id],
  );

  if (!rows.length) return res.status(404).json({ message: "Not found" });

  res.json({
    id: req.params.id,
    name: rows[0].name,
    subCastes: rows
      .filter((r) => r.subId)
      .map((r) => ({ id: r.subId, name: r.subName })),
  });
});

/* ✏ UPDATE */
router.put("/:id", async (req, res) => {
  const { caste, subCastes = [] } = req.body;
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query("UPDATE caste SET name=? WHERE id=?", [
      caste,
      req.params.id,
    ]);

    await conn.query("DELETE FROM subcaste WHERE caste_id=?", [req.params.id]);

    if (subCastes.length) {
      const values = subCastes.map((s) => [req.params.id, s]);
      await conn.query("INSERT INTO subcaste (caste_id, name) VALUES ?", [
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
