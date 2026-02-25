import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import AdminLoginRoutes from "./routes/AdminLogin.js";
import verifyAdmin from "./middleware/verifyAdmin.js";
import CreateProfileRoutes from "./routes/CreateProfile.js";
import ViewProfilesRoutes from "./routes/ViewProfiles.js";
import CasteRoutes from "./routes/Caste.js";
import EducationRoutes from "./routes/Education.js";
import ZodiacRoutes from "./routes/Zodiac.js";
import LocationRoutes from "./routes/Location.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/api/admin/login", AdminLoginRoutes);
app.get("/api/admin/dashboard", verifyAdmin, (req, res) => {
  res.json({ message: "Welcome Admin" });
});
app.use("/api/admin/create-profile", CreateProfileRoutes);
app.use("/api/admin/view-profiles", ViewProfilesRoutes);
app.use("/api/admin/caste", CasteRoutes);
app.use("/api/admin/education", EducationRoutes);
app.use("/api/admin/zodiac", ZodiacRoutes);
app.use("/api/admin/location", LocationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
