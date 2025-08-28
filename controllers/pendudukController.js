// backend/controllers/pendudukController.js

const Penduduk = require('../models/Penduduk');

/**
 * @desc    Mengambil semua data penduduk dengan pagination
 * @route   GET /api/penduduk
 * @access  Public
 */
exports.getAllPenduduk = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skipIndex = (page - 1) * limit;

  try {
    const { dusun } = req.query;
    const matchStage = {};

    if (dusun && dusun !== 'Semua') {
      matchStage.dusun = dusun;
    }

    const totalCount = await Penduduk.countDocuments(matchStage);
    const penduduk = await Penduduk.find(matchStage)
      .limit(limit)
      .skip(skipIndex);

    res.json({
      data: penduduk,
      pagination: {
        currentPage: page,
        limit: limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount: totalCount,
      },
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: 'Gagal mengambil data penduduk', error: error.message });
  }
};
