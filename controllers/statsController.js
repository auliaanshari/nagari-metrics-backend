// backend/controllers/statsController.js

const Penduduk = require('../models/Penduduk');
const Anggaran = require('../models/Anggaran');

/**
 * @desc    Mengambil statistik distribusi usia penduduk
 * @route   GET /api/stats/usia
 * @access  Public
 */
exports.getStatistikUsia = async (req, res) => {
  try {
    const { dusun } = req.query;
    const matchStage = {};

    if (dusun && dusun !== 'Semua') {
      matchStage.dusun = dusun;
    }

    const statsUsia = await Penduduk.aggregate([
      { $match: matchStage },
      {
        $bucket: {
          groupBy: '$usia',
          boundaries: [0, 11, 21, 31, 41, 51, 61, 71, 81],
          default: '81+',
          output: {
            jumlah: { $sum: 1 },
          },
        },
      },
      {
        $project: {
          _id: {
            $switch: {
              branches: [
                { case: { $eq: ['$_id', 0] }, then: '0-10' },
                { case: { $eq: ['$_id', 11] }, then: '11-20' },
                { case: { $eq: ['$_id', 21] }, then: '21-30' },
                { case: { $eq: ['$_id', 31] }, then: '31-40' },
                { case: { $eq: ['$_id', 41] }, then: '41-50' },
                { case: { $eq: ['$_id', 51] }, then: '51-60' },
                { case: { $eq: ['$_id', 61] }, then: '61-70' },
                { case: { $eq: ['$_id', 71] }, then: '71-80' },
              ],
              default: '81+',
            },
          },
          jumlah: 1,
        },
      },
    ]);

    res.json(statsUsia);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil statistik usia',
      error: error.message,
    });
  }
};

/**
 * @desc    Mengambil statistik distribusi pendidikan penduduk
 * @route   GET /api/stats/pendidikan
 * @access  Public
 */
exports.getStatistikPendidikan = async (req, res) => {
  try {
    const { dusun } = req.query;
    const matchStage = {};
    if (dusun && dusun !== 'Semua') {
      matchStage.dusun = dusun;
    }

    const statsPendidikan = await Penduduk.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$pendidikan',
          jumlah: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    res.json(statsPendidikan);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil statistik pendidikan',
      error: error.message,
    });
  }
};

/**
 * @desc    Mengambil ringkasan total anggaran (pendapatan & belanja)
 * @route   GET /api/stats/anggaran-summary
 * @access  Public
 */
exports.getAnggaranSummary = async (req, res) => {
  try {
    const summary = await Anggaran.aggregate([
      {
        $group: {
          _id: '$kategori_utama', // Kelompokkan berdasarkan PENDAPATAN, BELANJA, dll.
          total_anggaran: { $sum: '$nilai_anggaran' },
          total_realisasi: { $sum: '$nilai_realisasi' },
        },
      },
    ]);

    // Ubah format array menjadi objek agar mudah diakses di frontend
    const result = summary.reduce((acc, item) => {
      acc[item._id.toLowerCase()] = {
        anggaran: item.total_anggaran,
        realisasi: item.total_realisasi,
      };
      return acc;
    }, {});

    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: 'Gagal mengambil ringkasan anggaran',
      error: error.message,
    });
  }
};

/**
 * @desc    Mengambil statistik distribusi gender
 * @route   GET /api/stats/gender
 * @access  Public
 */
exports.getStatistikGender = async (req, res) => {
  try {
    const { dusun } = req.query;
    const matchStage = {};
    if (dusun && dusun !== 'Semua') matchStage.dusun = dusun;

    const stats = await Penduduk.aggregate([
      { $match: matchStage },
      { $group: { _id: '$jenis_kelamin', jumlah: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil statistik gender' });
  }
};
