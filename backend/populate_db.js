const pool = require('./config/db');

const populate = async () => {
  try {
    // 1. Insert Familles
    const familles = await pool.query(`
      INSERT INTO famille (name, image, status) VALUES 
      ('Alimentation', 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=500', 'Actif'),
      ('Hygiène & Beauté', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=500', 'Actif'),
      ('Bricolage', 'https://images.unsplash.com/photo-1581141849291-1125c7b692b5?q=80&w=500', 'Actif')
      RETURNING id, name
    `);

    const fAlim = familles.rows.find(f => f.name === 'Alimentation').id;
    const fHygiene = familles.rows.find(f => f.name === 'Hygiène & Beauté').id;
    const fBrico = familles.rows.find(f => f.name === 'Bricolage').id;

    // 2. Insert Categories
    const categories = await pool.query(`
      INSERT INTO categorie (name, famille_id) VALUES 
      ('Boissons', ${fAlim}),
      ('Snacks', ${fAlim}),
      ('Savons', ${fHygiene}),
      ('Shampoings', ${fHygiene}),
      ('Outils', ${fBrico}),
      ('Peinture', ${fBrico})
      RETURNING id, name
    `);

    const cBoissons = categories.rows.find(c => c.name === 'Boissons').id;
    const cSavons = categories.rows.find(c => c.name === 'Savons').id;
    const cOutils = categories.rows.find(c => c.name === 'Outils').id;

    // 3. Insert Products
    await pool.query(`
      INSERT INTO products (name, barcode, price, purchase_price, stock, unit, status, image_url, categorie_id) VALUES 
      ('Coca Cola 1.5L', '5449000000996', 12.50, 9.50, 45, 'Piece', 'Disponible', 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500', ${cBoissons}),
      ('Eau Minérale Sidi Ali 1.5L', '6111245000018', 6.00, 4.20, 120, 'Piece', 'Disponible', 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=500', ${cBoissons}),
      ('Savon Dove Original', '8717163739213', 8.50, 6.00, 4, 'Piece', 'Faible', 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=500', ${cSavons}),
      ('Marteau Standard', '3253561514889', 85.00, 55.00, 15, 'Piece', 'Disponible', 'https://images.unsplash.com/photo-1586864387917-f579ae5259fb?q=80&w=500', ${cOutils}),
      ('Perceuse Bosch Professional', '3165140888448', 1250.00, 950.00, 0, 'Piece', 'Rupture', 'https://images.unsplash.com/photo-1504148455328-497c5ef21565?q=80&w=500', ${cOutils})
    `);

    console.log('Database successfully populated with localized sample data!');
    process.exit();
  } catch (err) {
    console.error('Error populating database:', err);
    process.exit(1);
  }
};

populate();
