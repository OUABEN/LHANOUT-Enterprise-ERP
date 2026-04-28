const pool = require('../config/db');

const promotionModel = {
  getAll: async () => {
    const query = `
      SELECT 
        pr.*, 
        p.name as product_name, p.price as original_price, p.purchase_price, p.image_url,
        c.name as category_name,
        f.name as famille_name, f.image as famille_image
      FROM promotions pr
      JOIN products p ON pr.product_id = p.id
      JOIN categorie c ON p.categorie_id = c.id
      JOIN famille f ON c.famille_id = f.id
      ORDER BY f.name, pr.start_date DESC
    `;
    const { rows } = await pool.query(query);
    return rows;
  },

  create: async (data) => {
    const { product_id, promo_price, start_date, end_date } = data;
    const query = `
      INSERT INTO promotions (product_id, promo_price, start_date, end_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await pool.query(query, [product_id, promo_price, start_date, end_date]);
    return rows[0];
  },

  delete: async (id) => {
    await pool.query('DELETE FROM promotions WHERE id = $1', [id]);
  }
};

module.exports = promotionModel;
