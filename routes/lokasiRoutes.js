// backend/routes/lokasiRoutes.js

const express = require('express');
const router = express.Router();

const lokasiController = require('../controllers/lokasiController');

router.get('/', lokasiController.getLokasi);

module.exports = router;
