const promotionModel = require('../models/promotionModel');

const getPromotions = async (req, res) => {
  try {
    const data = await promotionModel.getAll();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching promotions' });
  }
};

const createPromotion = async (req, res) => {
  try {
    const promo = await promotionModel.create(req.body);
    res.json(promo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating promotion' });
  }
};

const deletePromotion = async (req, res) => {
  try {
    await promotionModel.delete(req.params.id);
    res.json({ message: 'Promotion deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting promotion' });
  }
};

module.exports = { getPromotions, createPromotion, deletePromotion };
