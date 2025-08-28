// backend/scripts/seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker/locale/id_ID');
const Penduduk = require('../models/Penduduk');
const Anggaran = require('../models/Anggaran');
const Lokasi = require('../models/Lokasi');
const connectDB = require('../config/db');

// --- KONFIGURASI UNTUK REALISME DATA ---

// 1. PEMBOBOTAN RENTANG USIA (untuk Piramida Penduduk)
const weightedAgeBrackets = [
  { weight: 25, value: { min: 0, max: 17 } }, // Anak & Remaja
  { weight: 45, value: { min: 18, max: 45 } }, // Dewasa Muda & Produktif
  { weight: 23, value: { min: 46, max: 65 } }, // Dewasa Paruh Baya
  { weight: 7, value: { min: 66, max: 90 } }, // Lansia
];

// 2. PEMBOBOTAN TINGKAT PENDIDIKAN DEWASA
const weightedPendidikan = [
  { weight: 3, value: 'Tidak Sekolah' },
  { weight: 15, value: 'SD' },
  { weight: 25, value: 'SMP' },
  { weight: 40, value: 'SMA' },
  { weight: 10, value: 'Diploma' },
  { weight: 7, value: 'Sarjana' },
  { weight: 2, value: 'Magister' },
];

// 3. KUMPULAN PEKERJAAN
const pekerjaanUmum = ['Petani', 'Nelayan', 'Wirausaha', 'Buruh'];
const pekerjaanMenengah = [
  'Karyawan Swasta',
  'Guru Honorer',
  'Perangkat Nagari',
];
const pekerjaanTinggi = ['PNS', 'Guru', 'Dokter', 'Manajer'];
const pekerjaanNonFormal = [
  'Tidak Bekerja',
  'Mengurus Rumah Tangga',
  'Pensiunan',
];
const dusunList = ['Dusun A', 'Dusun B', 'Dusun C', 'Dusun D', 'Dusun E'];

/**
 * FUNGSI UNTUK MEMBUAT DATA LOKASI
 */
const seedLokasi = async () => {
  console.log('Membuat data lokasi...');
  await Lokasi.deleteMany({});

  const lokasiData = {
    nama_lokasi: 'Kantor Wali Nagari Tanjuang Gadang',
    deskripsi: 'Kecamatan Lareh Sago Halaban, Kabupaten Lima Puluh Kota.',
    lat: -0.3043671,
    lng: 100.7397252,
  };

  await Lokasi.create(lokasiData);
  console.log('✅ Data lokasi berhasil diisi!');
};

/**
 * FUNGSI UNTUK MEMBUAT DATA KEPENDUDUKAN
 */
const seedPenduduk = async (total) => {
  console.log(`Membuat ${total} data penduduk dengan distribusi realistis...`);
  const pendudukData = [];

  for (let i = 0; i < total; i++) {
    // 1. Buat usia berdasarkan bobot piramida penduduk
    const ageBracket = faker.helpers.weightedArrayElement(weightedAgeBrackets);
    const usia = faker.number.int(ageBracket);

    let pendidikan;
    let pekerjaan;

    // 2. Tentukan pendidikan & pekerjaan berdasarkan usia
    if (usia <= 18) {
      pekerjaan = 'Pelajar';
      if (usia <= 5) pendidikan = 'Belum Sekolah';
      else if (usia <= 12) pendidikan = 'SD';
      else if (usia <= 15)
        pendidikan = faker.helpers.arrayElement(['SD', 'SMP']);
      else pendidikan = faker.helpers.arrayElement(['SMP', 'SMA']);
    } else {
      pendidikan = faker.helpers.weightedArrayElement(weightedPendidikan);

      switch (pendidikan) {
        case 'Tidak Sekolah':
        case 'SD':
        case 'SMP':
          pekerjaan = faker.helpers.arrayElement([
            ...pekerjaanUmum,
            ...pekerjaanNonFormal.slice(0, 2),
          ]);
          break;
        case 'SMA':
        case 'Diploma':
          pekerjaan = faker.helpers.arrayElement([
            ...pekerjaanUmum,
            ...pekerjaanMenengah,
            ...pekerjaanNonFormal.slice(0, 2),
          ]);
          break;
        case 'Sarjana':
        case 'Magister':
          if (usia < 26 && pendidikan === 'Magister') pendidikan = 'Sarjana';
          pekerjaan = faker.helpers.arrayElement([
            ...pekerjaanMenengah,
            ...pekerjaanTinggi,
            ...pekerjaanNonFormal.slice(0, 2),
          ]);
          break;
      }

      if (usia > 65 && Math.random() > 0.3) {
        pekerjaan = faker.helpers.arrayElement(['Pensiunan', 'Tidak Bekerja']);
      }
    }

    pendudukData.push({
      nama: faker.person.fullName(),
      nik: faker.string.numeric(16),
      usia: usia,
      jenis_kelamin: faker.helpers.arrayElement(['Laki-laki', 'Perempuan']),
      pendidikan: pendidikan,
      pekerjaan: pekerjaan,
      dusun: faker.helpers.arrayElement(dusunList),
    });
  }

  await Penduduk.deleteMany({});
  await Penduduk.insertMany(pendudukData, { ordered: false });
  console.log('✅ Data penduduk berhasil diisi!');
};

/**
 * FUNGSI UNTUK MEMBUAT DATA ANGGARAN
 */
const seedAnggaran = async () => {
  console.log('Membuat data anggaran model APBDes...');
  const tahun = new Date().getFullYear() - 1; // Mengambil tahun lalu
  const generateRealisasi = (anggaran) => {
    if (anggaran === 0) return 0;
    const persentase = faker.number.int({ min: 20, max: 110 }) / 100;
    return Math.floor(anggaran * persentase);
  };

  const anggaranItems = [
    // PENDAPATAN
    { kat: 'PENDAPATAN', jenis: 'Dana Desa', ang: 1050000000 },
    { kat: 'PENDAPATAN', jenis: 'Alokasi Dana Desa', ang: 850000000 },
    {
      kat: 'PENDAPATAN',
      jenis: 'Bagi Hasil Pajak dan Retribusi',
      ang: 40000000,
    },
    {
      kat: 'PENDAPATAN',
      jenis: 'Lain-Lain Pendapatan Asli Desa',
      ang: 50000000,
    },
    // BELANJA
    {
      kat: 'BELANJA',
      jenis: 'BIDANG PENYELENGGARAN PEMERINTAHAN DESA',
      ang: 1020000000,
    },
    {
      kat: 'BELANJA',
      jenis: 'BIDANG PELAKSANAAN PEMBANGUNAN DESA',
      ang: 940000000,
    },
    { kat: 'BELANJA', jenis: 'BIDANG PEMBINAAN KEMASYARAKATAN', ang: 65000000 },
    // PEMBIAYAAN
    {
      kat: 'PEMBIAYAAN',
      jenis: 'Penerimaan Pembiayaan (SILPA Tahun Lalu)',
      ang: 420000000,
    },
  ];

  const anggaranData = anggaranItems.map((item) => ({
    kategori_utama: item.kat,
    jenis_anggaran: item.jenis,
    tahun: tahun,
    nilai_anggaran: item.ang,
    nilai_realisasi: generateRealisasi(item.ang),
  }));

  await Anggaran.deleteMany({});
  await Anggaran.insertMany(anggaranData);
  console.log('✅ Data anggaran realistis berhasil diisi!');
};

/**
 * FUNGSI UTAMA UNTUK MENJALANKAN SEMUA SEEDER
 */
const runAllSeeders = async () => {
  try {
    await connectDB();
    await seedPenduduk(5127); // Tentukan jumlah penduduk yang ingin dibuat
    await seedLokasi();
    await seedAnggaran();
  } catch (error) {
    console.error(`❌ Gagal menjalankan proses seeder: ${error.message}`);
  } finally {
    await mongoose.disconnect();
    console.log('Koneksi MongoDB ditutup.');
  }
};

// Jalankan semua seeder
runAllSeeders();
