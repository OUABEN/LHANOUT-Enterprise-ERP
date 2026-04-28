const express = require('express');
const router = express.Router();
const { getPromotions, createPromotion, deletePromotion } = require('../controllers/promotionController');
const protect = require('../middleware/authMiddleware');

router.get('/', protect, getPromotions);
router.post('/', protect, createPromotion);
router.delete('/:id', protect, deletePromotion);

module.exports = router;
