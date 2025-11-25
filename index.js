import express from "express";
import cors from 'cors';
import dotenv from 'dotenv'
import siswaRoutes from "./routers/siswaRoutes.js"; // ← penting: ada .js
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Health check
// app.get("/", (req, res) => {
//   res.json({ message: "API Siswa berjalan" });
// })

// Endpoint CRUD siswa
app.use("/api/siswa", siswaRoutes);

app.listen(process.env.APP_PORT, () => {
  console.log(`Server berjalan di http://localhost:${process.env.APP_PORT}`);
});
