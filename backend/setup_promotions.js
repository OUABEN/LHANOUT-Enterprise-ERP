const pool = require('./config/db');

const setupPromotions = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS promotions (
      id SERIAL PRIMARY KEY,
      product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
      promo_price DECIMAL(10,2) NOT NULL,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(query);
    console.log('Promotions table created or already exists.');
  } catch (err) {
    console.error('Error creating promotions table:', err);
  }
};

setupPromotions();
