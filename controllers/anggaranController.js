// backend/controllers/anggaranController.js
const Anggaran = require('../models/Anggaran');

exports.getAllAnggaran = async (req, res) => {
  try {
    const anggaran = await Anggaran.find({}).sort({
      tahun: -1,
      jenis_anggaran: 1,
    });
    res.json(anggaran);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Gagal mengambil data anggaran', error: error.message });
  }
};
