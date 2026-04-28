const pool = require('./config/db');

const addPurchasePrice = async () => {
  const query = `
    ALTER TABLE products ADD COLUMN IF NOT EXISTS purchase_price DECIMAL(10,2) DEFAULT 0.00;
  `;
  try {
    await pool.query(query);
    console.log('purchase_price column added to products table.');
  } catch (err) {
    console.error('Error adding purchase_price:', err);
  }
};

addPurchasePrice();
