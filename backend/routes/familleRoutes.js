const express = require('express');
const { getFamilles, addFamille, editFamille, removeFamille } = require('../controllers/familleController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getFamilles);
router.post('/', addFamille);
router.put('/:id', editFamille);
router.delete('/:id', removeFamille);

module.exports = router;
