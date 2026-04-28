const categorieModel = require('../models/categorieModel');

const getCategories = async (req, res) => {
  try {
    const categories = await categorieModel.getCategoriesByFamille(req.params.famille_id);
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addCategorie = async (req, res) => {
  const { name, famille_id } = req.body;
  try {
    const newCategorie = await categorieModel.createCategorie(name, famille_id);
    res.status(201).json(newCategorie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const editCategorie = async (req, res) => {
  const { name, famille_id } = req.body;
  try {
    const updatedCategorie = await categorieModel.updateCategorie(req.params.id, name, famille_id);
    res.json(updatedCategorie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeCategorie = async (req, res) => {
  try {
    await categorieModel.deleteCategorie(req.params.id);
    res.json({ message: 'Categorie deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCategories, addCategorie, editCategorie, removeCategorie };
