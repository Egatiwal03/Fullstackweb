// routes/siswaRoutes.js
import express from "express";
import {
  getSiswa,
  getSiswaById,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} from "../controllers/siswaController.js";

const router = express.Router();

router.get("/", getSiswa);
router.get("/:id", getSiswaById);
router.post("/", createSiswa);
router.put("/:id", updateSiswa);
router.delete("/:id", deleteSiswa);

export default router;
