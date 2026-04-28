const express = require('express');
const { 
  getProducts, 
  getAll, 
  addProduct, 
  editProduct, 
  removeProduct, 
  getAnalytics,
  getChartData,
  getReport
} = require('../controllers/productController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/all', protect, getAll);
router.get('/stats', protect, getAnalytics);
router.get('/stats/chart', protect, getChartData);
router.get('/report', protect, getReport);
router.get('/:categorie_id', protect, getProducts);
router.post('/', protect, addProduct);
router.put('/:id', protect, editProduct);
router.delete('/:id', protect, removeProduct);

module.exports = router;
