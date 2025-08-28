// backend/controllers/lokasiController.js

const Lokasi = require('../models/Lokasi');

/**
 * @desc    Mengambil data lokasi (contoh: Balai Nagari)
 * @route   GET /api/lokasi
 * @access  Public
 */
exports.getLokasi = async (req, res) => {
  try {
    // Kita cari satu lokasi, misalnya yang pertama kali dibuat di database
    const lokasiUtama = await Lokasi.findOne();

    if (!lokasiUtama) {
      return res.status(404).json({ message: 'Data lokasi tidak ditemukan.' });
    }

    res.json(lokasiUtama);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: 'Gagal mengambil data lokasi', error: error.message });
  }
};
