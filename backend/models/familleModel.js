const db = require('../config/db');

const getAllFamilles = async () => {
  const { rows } = await db.query('SELECT * FROM famille ORDER BY name ASC');
  return rows;
};

const createFamille = async (name, image, status) => {
  const { rows } = await db.query(
    'INSERT INTO famille (name, image, status) VALUES ($1, $2, $3) RETURNING *',
    [name, image, status]
  );
  return rows[0];
};

const updateFamille = async (id, name, image, status) => {
  const { rows } = await db.query(
    'UPDATE famille SET name = $1, image = $2, status = $3 WHERE id = $4 RETURNING *',
    [name, image, status, id]
  );
  return rows[0];
};

const deleteFamille = async (id) => {
  await db.query('DELETE FROM famille WHERE id = $1', [id]);
};

module.exports = { getAllFamilles, createFamille, updateFamille, deleteFamille };
