import multer from "multer";
import fs from "fs";
import path from "path";

const baseDir = path.join(process.cwd(), "uploads");

// create folders automatically
const createFolder = (folder) => {
  const dir = path.join(baseDir, folder);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "avatar") cb(null, createFolder("avatars"));
    else if (file.fieldname === "gallery") cb(null, createFolder("gallery"));
    else if (file.fieldname === "idProof") cb(null, createFolder("idProofs"));
    else if (file.fieldname === "horoscopePdf")
      cb(null, createFolder("horoscopes"));
  },

  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, unique);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "horoscopePdf") {
    if (file.mimetype !== "application/pdf")
      return cb(new Error("Only PDF allowed"), false);
  } else {
    if (!file.mimetype.startsWith("image/"))
      return cb(new Error("Only images allowed"), false);
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export default upload;
