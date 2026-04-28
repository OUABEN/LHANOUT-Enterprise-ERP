const pool = require('../config/db');

const entrepotModel = {
  getFullData: async () => {
    const query = `
      SELECT 
        f.id as famille_id, f.name as famille_name, f.image as famille_image,
        c.id as categorie_id, c.name as categorie_name,
        p.id as product_id, p.name as product_name, p.price as product_price, 
        p.stock as product_stock, p.status as product_status, p.image_url as product_image
      FROM famille f
      LEFT JOIN categorie c ON c.famille_id = f.id
      LEFT JOIN products p ON p.categorie_id = c.id
      ORDER BY f.name, c.name, p.name
    `;
    const { rows } = await pool.query(query);
    
    // Grouping logic
    const result = [];
    const familleMap = {};

    rows.forEach(row => {
      if (!familleMap[row.famille_id]) {
        familleMap[row.famille_id] = {
          id: row.famille_id,
          name: row.famille_name,
          image: row.famille_image,
          categories: []
        };
        result.push(familleMap[row.famille_id]);
      }

      if (row.categorie_id) {
        let category = familleMap[row.famille_id].categories.find(c => c.id === row.categorie_id);
        if (!category) {
          category = {
            id: row.categorie_id,
            name: row.categorie_name,
            products: []
          };
          familleMap[row.famille_id].categories.push(category);
        }

        if (row.product_id) {
          category.products.push({
            id: row.product_id,
            name: row.product_name,
            price: row.product_price,
            stock: row.product_stock,
            status: row.product_status,
            image_url: row.product_image
          });
        }
      }
    });

    return result;
  }
};

module.exports = entrepotModel;
