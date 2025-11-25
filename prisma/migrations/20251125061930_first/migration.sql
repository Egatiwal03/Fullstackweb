/*
  Warnings:

  - Made the column `alamat_siswa` on table `siswa` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tgl_lahir` on table `siswa` required. This step will fail if there are existing NULL values in that column.
  - Made the column `jurusan` on table `siswa` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `siswa` MODIFY `alamat_siswa` VARCHAR(191) NOT NULL,
    MODIFY `tgl_lahir` DATETIME(3) NOT NULL,
    MODIFY `jurusan` VARCHAR(191) NOT NULL;
