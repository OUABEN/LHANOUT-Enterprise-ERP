const entrepotModel = require('../models/entrepotModel');

const getFullEntrepot = async (req, res) => {
  try {
    const data = await entrepotModel.getFullData();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching entrepot data' });
  }
};

module.exports = { getFullEntrepot };
