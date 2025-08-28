// backend/routes/anggaranRoutes.js
const express = require('express');
const router = express.Router();
const anggaranController = require('../controllers/anggaranController');

router.get('/', anggaranController.getAllAnggaran);

module.exports = router;
