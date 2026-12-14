// Definisi kolom form. Nama "key" HARUS sama dengan nama kolom di notebook.
export const FIELD_SISWA = [
  { key: "kelas", label: "Kelas (mis. 4A)" },
  { key: "hobi", label: "Hobi" },
  { key: "pilihan_utama", label: "Pilihan utama" },
  { key: "pilihan_alternatif", label: "Pilihan alternatif" },
  { key: "kesediaan_latihan", label: "Bersedia latihan?", opsi: ["Bersedia", "Tidak Bersedia"] },
  { key: "kesediaan_membayar", label: "Bersedia membayar?", opsi: ["Bersedia", "Tidak Bersedia"] },
  { key: "batas_iuran_bulanan", label: "Batas iuran (Rp)", type: "number" },
  { key: "iuran_ekskul_pilihan", label: "Iuran ekskul (Rp)", type: "number" },
  { key: "semester", label: "Semester", opsi: ["Ganjil", "Genap"] },
];

export const FIELD_ESKUL = [
  { key: "nama_ekskul", label: "Nama ekskul" },
  { key: "semester", label: "Semester", opsi: ["Ganjil", "Genap"] },
  { key: "iuran_bulanan", label: "Iuran bulanan (Rp)", type: "number" },
  { key: "kapasitas_peserta", label: "Kapasitas", type: "number" },
  { key: "jumlah_pendaftar", label: "Pendaftar", type: "number" },
  { key: "jumlah_anggota_aktif", label: "Anggota aktif", type: "number" },
  { key: "jumlah_siswa_berhenti", label: "Siswa berhenti", type: "number" },
  { key: "ketersediaan_pelatih", label: "Pelatih", opsi: ["Tersedia", "Tidak Tersedia"] },
  { key: "ketersediaan_fasilitas", label: "Fasilitas", opsi: ["Memadai", "Terbatas"] },
  { key: "biaya_operasional_lain", label: "Biaya operasional (Rp)", type: "number" },
];

// Ubah baris array menjadi objek berdasarkan urutan field
const buat = (fields, baris) =>
  baris.map((r) => Object.fromEntries(fields.map((f, i) => [f.key, r[i]])));

export const CONTOH_SISWA = buat(FIELD_SISWA, [
  ["4A", "Berenang", "Karate", "Futsal", "Bersedia", "Bersedia", 75000, 50000, "Ganjil"],
  ["2B", "Menari", "Tari", "Futsal", "Bersedia", "Bersedia", 50000, 40000, "Ganjil"],
  ["3A", "Membaca", "Futsal", "Karate", "Tidak Bersedia", "Tidak Bersedia", 25000, 60000, "Ganjil"],
  ["5B", "Menghafal", "Silat", "Karate", "Bersedia", "Bersedia", 100000, 45000, "Ganjil"],
  ["1A", "Membaca", "Futsal", "Tari", "Bersedia", "Bersedia", 60000, 50000, "Ganjil"],
  ["6A", "Berenang", "Karate", "Silat", "Bersedia", "Bersedia", 80000, 50000, "Ganjil"],
]);

export const CONTOH_ESKUL = buat(FIELD_ESKUL, [
  ["Karate", "Ganjil", 50000, 35, 46, 40, 2, "Tersedia", "Memadai", 120000],
  ["Futsal", "Ganjil", 60000, 30, 38, 33, 3, "Tersedia", "Terbatas", 150000],
  ["Tari", "Ganjil", 40000, 25, 20, 15, 4, "Tersedia", "Memadai", 90000],
  ["Silat", "Ganjil", 45000, 30, 18, 12, 5, "Tidak Tersedia", "Terbatas", 80000],
]);
