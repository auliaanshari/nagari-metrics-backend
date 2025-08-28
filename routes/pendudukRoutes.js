// backend/routes/pendudukRoutes.js

const express = require('express');
const router = express.Router();

const pendudukController = require('../controllers/pendudukController');

router.get('/', pendudukController.getAllPenduduk);

module.exports = router;
