// models/Lokasi.js
const mongoose = require('mongoose');

const lokasiSchema = new mongoose.Schema(
  {
    nama_lokasi: { type: String, required: true },
    deskripsi: { type: String },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

const Lokasi = mongoose.model('Lokasi', lokasiSchema);

module.exports = Lokasi;
