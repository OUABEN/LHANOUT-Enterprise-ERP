const db = require('../config/db');

const createUser = async (name, email, password) => {
  const queryText = 'INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING *';
  const values = [name, email, password];
  const { rows } = await db.query(queryText, values);
  return rows[0];
};

const findUserByEmail = async (email) => {
  const queryText = 'SELECT * FROM users WHERE email = $1';
  const values = [email];
  const { rows } = await db.query(queryText, values);
  return rows[0];
};

const findUserById = async (id) => {
  const queryText = 'SELECT id, name, email FROM users WHERE id = $1';
  const values = [id];
  const { rows } = await db.query(queryText, values);
  return rows[0];
};

const updateUser = async (id, name, email) => {
  const queryText = 'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email';
  const values = [name, email, id];
  const { rows } = await db.query(queryText, values);
  return rows[0];
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
};
