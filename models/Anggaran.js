// backend/models/Anggaran.js
const mongoose = require('mongoose');

const anggaranSchema = new mongoose.Schema(
  {
    kategori_utama: {
      type: String,
      required: true,
      enum: ['PENDAPATAN', 'BELANJA', 'PEMBIAYAAN'],
    },
    jenis_anggaran: { type: String, required: true },
    tahun: { type: Number, required: true },
    nilai_anggaran: { type: Number, required: true },
    nilai_realisasi: { type: Number, required: true, default: 0 },
  },
  {
    timestamps: true,
  }
);

const Anggaran = mongoose.model('Anggaran', anggaranSchema);

module.exports = Anggaran;
