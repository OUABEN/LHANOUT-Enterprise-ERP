const pool = require('./config/db');

const addUnitColumn = async () => {
  const query = `
    ALTER TABLE products ADD COLUMN IF NOT EXISTS unit VARCHAR(20) DEFAULT 'Piece';
  `;
  try {
    await pool.query(query);
    console.log('unit column added to products table.');
  } catch (err) {
    console.error('Error adding unit column:', err);
  }
};

addUnitColumn();
