// controllers/siswaController.js
import {PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

// ➤ GET semua siswa
export const getSiswa = async (req, res) => {
  try {
    const siswa = await prisma.siswa.findMany();
    res.json(siswa);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ➤ GET siswa by ID
export const getSiswaById = async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID tidak valid" });
  }

  try {
    const siswa = await prisma.siswa.findUnique({
      where: { id },
    });

    if (!siswa) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }

    res.json(siswa);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ➤ CREATE siswa
export const createSiswa = async (req, res) => {
  const { kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;

  try {
    const newSiswa = await prisma.siswa.create({
      data: { kode_siswa, nama_siswa, alamat_siswa, tgl_lahir:new Date(tgl_lahir), jurusan },
    });
    res.json(newSiswa);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ➤ UPDATE siswa
export const updateSiswa = async (req, res) => {
  const id = Number(req.params.id);
  const { kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID tidak valid" });
  }

  try {
    const updated = await prisma.siswa.update({
      where: { id },
      data: { kode_siswa, nama_siswa, alamat_siswa, tgl_lahir:new Date(tgl_lahir), jurusan },
    });
    res.json(updated);
  } catch (error) {
    console.error("updateSiswa error:", error);
    res
      .status(404)
      .json({ message: "Gagal update / siswa tidak ditemukan", error: error.message });
  }
};

// ➤ DELETE siswa
export const deleteSiswa = async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "ID tidak valid" });
  }

  try {
    await prisma.siswa.delete({
      where: { id },
    });
    res.json({ message: "Data siswa berhasil dihapus" });
  } catch (error) {
    res.status(404).json({ message: "Siswa tidak ditemukan" });
  }
};
