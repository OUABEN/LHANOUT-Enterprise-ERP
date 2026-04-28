const express = require('express');
const { getCategories, addCategorie, editCategorie, removeCategorie } = require('../controllers/categorieController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/:famille_id', getCategories);
router.post('/', addCategorie);
router.put('/:id', editCategorie);
router.delete('/:id', removeCategorie);

module.exports = router;
