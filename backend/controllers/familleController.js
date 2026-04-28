const familleModel = require('../models/familleModel');

const getFamilles = async (req, res) => {
  try {
    const familles = await familleModel.getAllFamilles();
    res.json(familles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addFamille = async (req, res) => {
  const { name, image, status } = req.body;
  try {
    const newFamille = await familleModel.createFamille(name, image, status);
    res.status(201).json(newFamille);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const editFamille = async (req, res) => {
  const { name, image, status } = req.body;
  try {
    const updatedFamille = await familleModel.updateFamille(req.params.id, name, image, status);
    res.json(updatedFamille);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFamille = async (req, res) => {
  try {
    await familleModel.deleteFamille(req.params.id);
    res.json({ message: 'Famille deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFamilles, addFamille, editFamille, removeFamille };
