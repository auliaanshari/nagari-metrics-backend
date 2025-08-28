// models/Penduduk.js
const mongoose = require('mongoose');

const pendudukSchema = new mongoose.Schema(
  {
    nama: { type: String, required: true },
    nik: { type: String, required: true, unique: true },
    usia: { type: Number, required: true },
    jenis_kelamin: {
      type: String,
      enum: ['Laki-laki', 'Perempuan'],
      required: true,
    },
    pendidikan: { type: String, required: true },
    pekerjaan: { type: String, required: true },
    dusun: { type: String, required: true },
  },
  {
    timestamps: true, // Otomatis menambahkan createdAt dan updatedAt
  }
);

// Tambahkan index untuk optimasi query
pendudukSchema.index({ usia: 1, pendidikan: 1, dusun: 1, pekerjaan: 1 });

const Penduduk = mongoose.model('Penduduk', pendudukSchema);

module.exports = Penduduk;
