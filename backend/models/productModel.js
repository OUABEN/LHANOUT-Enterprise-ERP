const db = require('../config/db');

const getProductsByCategory = async (categorie_id) => {
  const { rows } = await db.query('SELECT * FROM products WHERE categorie_id = $1 ORDER BY name ASC', [categorie_id]);
  return rows;
};

const getAllProducts = async () => {
    const { rows } = await db.query('SELECT * FROM products ORDER BY name ASC');
    return rows;
};

const createProduct = async (data) => {
  const { name, barcode, price, stock, status, image_url, categorie_id, purchase_price, unit } = data;
  const { rows } = await db.query(
    'INSERT INTO products (name, barcode, price, stock, status, image_url, categorie_id, purchase_price, unit) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
    [name, barcode, price, stock, status, image_url, categorie_id, purchase_price || 0, unit || 'Piece']
  );
  return rows[0];
};

const updateProduct = async (id, data) => {
  const { name, barcode, price, stock, status, image_url, categorie_id, purchase_price, unit } = data;
  const { rows } = await db.query(
    'UPDATE products SET name = $1, barcode = $2, price = $3, stock = $4, status = $5, image_url = $6, categorie_id = $7, purchase_price = $8, unit = $9 WHERE id = $10 RETURNING *',
    [name, barcode, price, stock, status, image_url, categorie_id, purchase_price, unit, id]
  );
  return rows[0];
};

const deleteProduct = async (id) => {
  await db.query('DELETE FROM products WHERE id = $1', [id]);
};

const getStats = async () => {
    const totalProducts = await db.query('SELECT COUNT(*) FROM products');
    const lowStock = await db.query("SELECT COUNT(*) FROM products WHERE status = 'Faible' OR stock < 5");
    const outOfStock = await db.query("SELECT COUNT(*) FROM products WHERE status = 'Rupture' OR stock = 0");
    
    return {
        total: parseInt(totalProducts.rows[0].count),
        lowStock: parseInt(lowStock.rows[0].count),
        outOfStock: parseInt(outOfStock.rows[0].count)
    };
};

const getChartStats = async () => {
    const query = `
      SELECT f.name, COUNT(p.id) as count
      FROM famille f
      LEFT JOIN categorie c ON c.famille_id = f.id
      LEFT JOIN products p ON p.categorie_id = c.id
      GROUP BY f.id, f.name
      ORDER BY count DESC
      LIMIT 7
    `;
    const { rows } = await db.query(query);
    return rows;
};

const getReportStats = async () => {
    const valuationByFamille = await db.query(`
      SELECT f.name, SUM(p.price * p.stock) as total_value
      FROM famille f
      LEFT JOIN categorie c ON c.famille_id = f.id
      LEFT JOIN products p ON p.categorie_id = c.id
      GROUP BY f.id, f.name
      ORDER BY total_value DESC
    `);

    const topExpensive = await db.query(`
      SELECT name, price, stock, unit FROM products ORDER BY price DESC LIMIT 5
    `);

    const topStock = await db.query(`
      SELECT name, stock, unit FROM products ORDER BY stock DESC LIMIT 5
    `);

    return {
      valuation: valuationByFamille.rows,
      expensive: topExpensive.rows,
      stock: topStock.rows
    };
};

module.exports = { getProductsByCategory, getAllProducts, createProduct, updateProduct, deleteProduct, getStats, getChartStats, getReportStats };
