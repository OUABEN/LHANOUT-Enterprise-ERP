const db = require('../config/db');

const getCategoriesByFamille = async (famille_id) => {
  const { rows } = await db.query('SELECT * FROM categorie WHERE famille_id = $1 ORDER BY name ASC', [famille_id]);
  return rows;
};

const createCategorie = async (name, famille_id) => {
  const { rows } = await db.query(
    'INSERT INTO categorie (name, famille_id) VALUES ($1, $2) RETURNING *',
    [name, famille_id]
  );
  return rows[0];
};

const updateCategorie = async (id, name, famille_id) => {
  const { rows } = await db.query(
    'UPDATE categorie SET name = $1, famille_id = $2 WHERE id = $3 RETURNING *',
    [name, famille_id, id]
  );
  return rows[0];
};

const deleteCategorie = async (id) => {
  await db.query('DELETE FROM categorie WHERE id = $1', [id]);
};

module.exports = { getCategoriesByFamille, createCategorie, updateCategorie, deleteCategorie };
