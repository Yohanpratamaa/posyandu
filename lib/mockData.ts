// Mock Data untuk Sistem Informasi Posyandu

export type KategoriPasien = "Balita" | "Ibu Menyusui" | "Lansia";
export type StatusGizi = "Baik" | "Kurang" | "Lebih" | "Buruk";
export type RisikoLevel = "Rendah" | "Sedang" | "Tinggi";

export interface Pasien {
  id: string;
  nama: string;
  nik: string;
  kategori: KategoriPasien;
  tanggalLahir: string;
  jenisKelamin: "L" | "P";
  alamat: string;
  namaWali?: string;
  tanggalDaftar: string;
  beratBadan?: number;
  tinggiBadan?: number;
  lingkarKepala?: number;
  statusGizi?: StatusGizi;
  beratBadanIbu?: number;
  statusLaktasi?: string;
  tekananDarahSistolik?: number;
  tekananDarahDiastolik?: number;
  kondisiUmum?: string;
}

export interface RiwayatPerkembangan {
  pasienId: string;
  tanggal: string;
  bulan: string;
  beratBadan: number;
  tinggiBadan: number;
  lingkarKepala?: number;
  keterangan?: string;
}

export interface HasilSkrining {
  pasienId: string;
  nama: string;
  kategori: KategoriPasien;
  tanggal: string;
  risiko: RisikoLevel;
  kondisi: string;
  rekomendasi: string;
}

export const dataPasien: Pasien[] = [
  { id: "P001", nama: "Aisyah Nur Rahmawati", nik: "3201010101050001", kategori: "Balita", tanggalLahir: "2023-03-15", jenisKelamin: "P", alamat: "Jl. Mawar No. 12, RT 02/RW 05", namaWali: "Siti Rahmawati", tanggalDaftar: "2023-03-20", beratBadan: 9.2, tinggiBadan: 78, lingkarKepala: 46, statusGizi: "Baik" },
  { id: "P002", nama: "Budi Santoso", nik: "3201010506040002", kategori: "Balita", tanggalLahir: "2022-06-05", jenisKelamin: "L", alamat: "Jl. Melati No. 8, RT 01/RW 03", namaWali: "Dewi Santoso", tanggalDaftar: "2022-06-10", beratBadan: 10.5, tinggiBadan: 82, lingkarKepala: 47, statusGizi: "Baik" },
  { id: "P003", nama: "Cahaya Putri Lestari", nik: "3201011208030003", kategori: "Balita", tanggalLahir: "2023-08-12", jenisKelamin: "P", alamat: "Jl. Kenanga No. 5, RT 04/RW 02", namaWali: "Ani Lestari", tanggalDaftar: "2023-08-15", beratBadan: 7.1, tinggiBadan: 68, lingkarKepala: 44, statusGizi: "Kurang" },
  { id: "P004", nama: "Daffa Rizki Pratama", nik: "3201010201050004", kategori: "Balita", tanggalLahir: "2021-01-02", jenisKelamin: "L", alamat: "Jl. Dahlia No. 3, RT 03/RW 01", namaWali: "Rina Pratama", tanggalDaftar: "2021-01-10", beratBadan: 12.8, tinggiBadan: 88, lingkarKepala: 48, statusGizi: "Baik" },
  { id: "P005", nama: "Eka Permatasari", nik: "3201011507020005", kategori: "Balita", tanggalLahir: "2024-07-15", jenisKelamin: "P", alamat: "Jl. Anggrek No. 17, RT 05/RW 04", namaWali: "Fitri Permatasari", tanggalDaftar: "2024-07-20", beratBadan: 5.8, tinggiBadan: 60, lingkarKepala: 40, statusGizi: "Baik" },
  { id: "P006", nama: "Faiz Al Hakim", nik: "3201010309040006", kategori: "Balita", tanggalLahir: "2022-09-03", jenisKelamin: "L", alamat: "Jl. Cempaka No. 9, RT 02/RW 06", namaWali: "Yuni Hakim", tanggalDaftar: "2022-09-08", beratBadan: 8.4, tinggiBadan: 73, lingkarKepala: 45, statusGizi: "Kurang" },
  { id: "P007", nama: "Sari Indah Wulandari", nik: "3201015512890007", kategori: "Ibu Menyusui", tanggalLahir: "1989-12-05", jenisKelamin: "P", alamat: "Jl. Mawar No. 12, RT 02/RW 05", tanggalDaftar: "2023-03-20", beratBadanIbu: 55, statusLaktasi: "Aktif Menyusui" },
  { id: "P008", nama: "Dewi Rahayu", nik: "3201015209920008", kategori: "Ibu Menyusui", tanggalLahir: "1992-09-22", jenisKelamin: "P", alamat: "Jl. Melati No. 8, RT 01/RW 03", tanggalDaftar: "2022-06-10", beratBadanIbu: 48, statusLaktasi: "Aktif Menyusui" },
  { id: "P009", nama: "Ratna Sari", nik: "3201015308960009", kategori: "Ibu Menyusui", tanggalLahir: "1996-08-03", jenisKelamin: "P", alamat: "Jl. Kenanga No. 5, RT 04/RW 02", tanggalDaftar: "2023-08-15", beratBadanIbu: 42, statusLaktasi: "Aktif Menyusui" },
  { id: "P010", nama: "Hj. Sutinem", nik: "3201015606540010", kategori: "Lansia", tanggalLahir: "1954-06-06", jenisKelamin: "P", alamat: "Jl. Dahlia No. 7, RT 01/RW 02", tanggalDaftar: "2020-01-15", tekananDarahSistolik: 145, tekananDarahDiastolik: 90, kondisiUmum: "Cukup Baik" },
  { id: "P011", nama: "Bpk. Slamet Riyadi", nik: "3201011204480011", kategori: "Lansia", tanggalLahir: "1948-04-12", jenisKelamin: "L", alamat: "Jl. Anggrek No. 21, RT 03/RW 05", tanggalDaftar: "2019-05-20", tekananDarahSistolik: 160, tekananDarahDiastolik: 100, kondisiUmum: "Perlu Perhatian" },
  { id: "P012", nama: "Ibu Marsini", nik: "3201015207520012", kategori: "Lansia", tanggalLahir: "1952-07-02", jenisKelamin: "P", alamat: "Jl. Cempaka No. 14, RT 02/RW 04", tanggalDaftar: "2020-08-10", tekananDarahSistolik: 130, tekananDarahDiastolik: 85, kondisiUmum: "Baik" },
];

export const riwayatPerkembanganP003: RiwayatPerkembangan[] = [
  { pasienId: "P003", tanggal: "2023-08-15", bulan: "0 bln", beratBadan: 3.2, tinggiBadan: 50, lingkarKepala: 33 },
  { pasienId: "P003", tanggal: "2023-09-15", bulan: "1 bln", beratBadan: 3.8, tinggiBadan: 53, lingkarKepala: 35 },
  { pasienId: "P003", tanggal: "2023-10-15", bulan: "2 bln", beratBadan: 4.5, tinggiBadan: 56, lingkarKepala: 37 },
  { pasienId: "P003", tanggal: "2023-11-15", bulan: "3 bln", beratBadan: 5.2, tinggiBadan: 59, lingkarKepala: 39 },
  { pasienId: "P003", tanggal: "2023-12-15", bulan: "4 bln", beratBadan: 5.8, tinggiBadan: 61, lingkarKepala: 40 },
  { pasienId: "P003", tanggal: "2024-01-15", bulan: "5 bln", beratBadan: 6.1, tinggiBadan: 63, lingkarKepala: 41 },
  { pasienId: "P003", tanggal: "2024-02-15", bulan: "6 bln", beratBadan: 6.4, tinggiBadan: 65, lingkarKepala: 42 },
  { pasienId: "P003", tanggal: "2024-03-15", bulan: "7 bln", beratBadan: 6.7, tinggiBadan: 66, lingkarKepala: 43 },
  { pasienId: "P003", tanggal: "2024-04-15", bulan: "8 bln", beratBadan: 7.0, tinggiBadan: 67, lingkarKepala: 44 },
  { pasienId: "P003", tanggal: "2024-05-15", bulan: "9 bln", beratBadan: 7.1, tinggiBadan: 68, lingkarKepala: 44 },
];

export const standarWHO = [
  { bulan: "0 bln", bbMin: 2.4, bbMax: 4.2, tbMin: 45.4, tbMax: 52.9 },
  { bulan: "1 bln", bbMin: 3.2, bbMax: 5.5, tbMin: 49.8, tbMax: 57.6 },
  { bulan: "2 bln", bbMin: 3.9, bbMax: 6.6, tbMin: 53.0, tbMax: 61.1 },
  { bulan: "3 bln", bbMin: 4.5, bbMax: 7.5, tbMin: 55.8, tbMax: 64.0 },
  { bulan: "4 bln", bbMin: 5.0, bbMax: 8.2, tbMin: 57.8, tbMax: 66.2 },
  { bulan: "5 bln", bbMin: 5.4, bbMax: 8.8, tbMin: 59.6, tbMax: 67.9 },
  { bulan: "6 bln", bbMin: 5.7, bbMax: 9.3, tbMin: 61.2, tbMax: 69.4 },
  { bulan: "7 bln", bbMin: 5.9, bbMax: 9.8, tbMin: 62.7, tbMax: 71.0 },
  { bulan: "8 bln", bbMin: 6.1, bbMax: 10.2, tbMin: 64.0, tbMax: 72.3 },
  { bulan: "9 bln", bbMin: 6.3, bbMax: 10.5, tbMin: 65.3, tbMax: 73.5 },
];

export const riwayatPerkembanganP001: RiwayatPerkembangan[] = [
  { pasienId: "P001", tanggal: "2023-03-20", bulan: "0 bln", beratBadan: 3.4, tinggiBadan: 51, lingkarKepala: 34 },
  { pasienId: "P001", tanggal: "2023-04-20", bulan: "1 bln", beratBadan: 4.2, tinggiBadan: 54, lingkarKepala: 36 },
  { pasienId: "P001", tanggal: "2023-05-20", bulan: "2 bln", beratBadan: 5.1, tinggiBadan: 57, lingkarKepala: 38 },
  { pasienId: "P001", tanggal: "2023-06-20", bulan: "3 bln", beratBadan: 5.9, tinggiBadan: 60, lingkarKepala: 40 },
  { pasienId: "P001", tanggal: "2023-07-20", bulan: "4 bln", beratBadan: 6.5, tinggiBadan: 62, lingkarKepala: 41 },
  { pasienId: "P001", tanggal: "2023-08-20", bulan: "5 bln", beratBadan: 7.0, tinggiBadan: 64, lingkarKepala: 42 },
  { pasienId: "P001", tanggal: "2023-09-20", bulan: "6 bln", beratBadan: 7.4, tinggiBadan: 66, lingkarKepala: 43 },
  { pasienId: "P001", tanggal: "2023-10-20", bulan: "7 bln", beratBadan: 7.8, tinggiBadan: 68, lingkarKepala: 44 },
  { pasienId: "P001", tanggal: "2023-11-20", bulan: "8 bln", beratBadan: 8.2, tinggiBadan: 70, lingkarKepala: 45 },
  { pasienId: "P001", tanggal: "2023-12-20", bulan: "9 bln", beratBadan: 8.6, tinggiBadan: 72, lingkarKepala: 46 },
  { pasienId: "P001", tanggal: "2024-01-20", bulan: "10 bln", beratBadan: 8.9, tinggiBadan: 74, lingkarKepala: 46 },
  { pasienId: "P001", tanggal: "2024-02-20", bulan: "11 bln", beratBadan: 9.1, tinggiBadan: 76, lingkarKepala: 46 },
  { pasienId: "P001", tanggal: "2024-03-20", bulan: "12 bln", beratBadan: 9.2, tinggiBadan: 78, lingkarKepala: 46 },
];

export const hasilSkrining: HasilSkrining[] = [
  { pasienId: "P003", nama: "Cahaya Putri Lestari", kategori: "Balita", tanggal: "2024-04-15", risiko: "Tinggi", kondisi: "Risiko Stunting - BB/TB di bawah standar", rekomendasi: "Konsultasi dokter, suplementasi gizi, pemantauan intensif" },
  { pasienId: "P006", nama: "Faiz Al Hakim", kategori: "Balita", tanggal: "2024-04-15", risiko: "Sedang", kondisi: "Gizi Kurang - Berat badan tidak naik selama 2 bulan", rekomendasi: "Peningkatan asupan gizi, PMT (Pemberian Makanan Tambahan)" },
  { pasienId: "P011", nama: "Bpk. Slamet Riyadi", kategori: "Lansia", tanggal: "2024-04-15", risiko: "Tinggi", kondisi: "Hipertensi Grade II - Tekanan darah 160/100 mmHg", rekomendasi: "Rujuk ke Puskesmas, pantau tekanan darah harian" },
  { pasienId: "P010", nama: "Hj. Sutinem", kategori: "Lansia", tanggal: "2024-04-15", risiko: "Sedang", kondisi: "Hipertensi Grade I - Tekanan darah 145/90 mmHg", rekomendasi: "Diet rendah garam, olahraga ringan, kontrol rutin" },
  { pasienId: "P009", nama: "Ratna Sari", kategori: "Ibu Menyusui", tanggal: "2024-04-15", risiko: "Sedang", kondisi: "Gizi Kurang - IMT 17.4 (Kurus)", rekomendasi: "Peningkatan asupan kalori dan protein, konseling gizi" },
  { pasienId: "P001", nama: "Aisyah Nur Rahmawati", kategori: "Balita", tanggal: "2024-04-15", risiko: "Rendah", kondisi: "Status gizi baik, pertumbuhan normal", rekomendasi: "Lanjutkan pemantauan rutin bulanan" },
];

export const statistikKunjungan = [
  { bulan: "Nov", balita: 28, ibu: 12, lansia: 10 },
  { bulan: "Des", balita: 25, ibu: 10, lansia: 9 },
  { bulan: "Jan", balita: 32, ibu: 14, lansia: 12 },
  { bulan: "Feb", balita: 30, ibu: 13, lansia: 11 },
  { bulan: "Mar", balita: 35, ibu: 15, lansia: 14 },
  { bulan: "Apr", balita: 38, ibu: 16, lansia: 13 },
];

export const kegiatanTerbaru = [
  { tanggal: "28 Apr 2026", kegiatan: "Penimbangan Balita Rutin", peserta: 38, keterangan: "Selesai" },
  { tanggal: "28 Apr 2026", kegiatan: "Pemeriksaan Lansia", peserta: 13, keterangan: "Selesai" },
  { tanggal: "28 Apr 2026", kegiatan: "Konsultasi Gizi Ibu Menyusui", peserta: 16, keterangan: "Selesai" },
  { tanggal: "15 Apr 2026", kegiatan: "Imunisasi Campak-Rubella", peserta: 12, keterangan: "Selesai" },
  { tanggal: "10 Apr 2026", kegiatan: "Penyuluhan PHBS", peserta: 45, keterangan: "Selesai" },
];
