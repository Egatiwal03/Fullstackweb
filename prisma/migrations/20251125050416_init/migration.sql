-- CreateTable
CREATE TABLE `Siswa` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_siswa` VARCHAR(191) NOT NULL,
    `nama_siswa` VARCHAR(191) NOT NULL,
    `alamat_siswa` VARCHAR(191) NULL,
    `tgl_lahir` DATETIME(3) NULL,
    `jurusan` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
