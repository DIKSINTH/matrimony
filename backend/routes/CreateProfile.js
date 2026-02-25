import express from "express";
import pool from "../config/db.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.post(
  "/add",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "gallery", maxCount: 10 },
    { name: "idProof", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        name,
        dob,
        age,
        phone,
        email,
        district,
        state,
        religion,
        caste,
        subCastes,
        education,
        occupation,
        salary,
        zodiac,
        star,
        horoscope,
        maritalStatus,
        marriages,
        children,
        heightCm,
        heightFt,
        heightIn,
        weight,
        idProofType,
      } = req.body;

      // ✅ FILES
      const avatar = req.files["avatar"]?.[0]?.filename || null;
      const gallery = req.files["gallery"]?.map((file) => file.filename) || [];
      const idProofFile = req.files["idProof"]?.[0]?.filename || null;

      // ✅ VALIDATION
      if (!name || !phone) {
        return res.status(400).json({ message: "Name & phone required" });
      }

      if (!idProofType || !idProofFile) {
        return res.status(400).json({ message: "ID Proof required" });
      }

      // ✅ SQL
      const sql = `
        INSERT INTO profiles (
          name, dob, age, phone, email, district, state,
          religion, caste, sub_castes,
          education, occupation, salary,
          zodiac, star, horoscope,
          marital_status, marriages, children,
          height_cm, height_ft, height_in, weight,
          avatar, gallery,
          id_proof_type, id_proof_file
        )
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      `;

      const values = [
        name,
        dob,
        age,
        phone,
        email,
        district,
        state,
        religion,
        caste,
        JSON.stringify(subCastes || []),
        education,
        occupation,
        salary,
        zodiac,
        star,
        horoscope,
        maritalStatus,
        marriages || 0,
        children || 0,
        heightCm,
        heightFt,
        heightIn,
        weight,
        avatar,
        JSON.stringify(gallery),
        idProofType,
        idProofFile,
      ];

      await pool.query(sql, values);

      res.json({ message: "✅ Profile created successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },
);

export default router;
