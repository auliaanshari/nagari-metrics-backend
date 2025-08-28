// backend/routes/statsRoutes.js

const express = require('express');
const router = express.Router();

const statsController = require('../controllers/statsController');

router.get('/usia', statsController.getStatistikUsia);
router.get('/pendidikan', statsController.getStatistikPendidikan);
router.get('/anggaran-summary', statsController.getAnggaranSummary);
router.get('/gender', statsController.getStatistikGender);

module.exports = router;
