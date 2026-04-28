const express = require('express');
const router = express.Router();
const { getFullEntrepot } = require('../controllers/entrepotController');
const protect = require('../middleware/authMiddleware');

router.get('/', protect, getFullEntrepot);

module.exports = router;
