const { Pool } = require('pg');
require('dotenv').config({ path: './.env' });

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const setup = async () => {
  try {
    // Drop existing tables to start fresh with new schema if needed
    // WARNING: This will delete data. In a real app, we'd use migrations.
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      );

      CREATE TABLE IF NOT EXISTS famille (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image TEXT,
        status VARCHAR(50) DEFAULT 'Actif'
      );

      CREATE TABLE IF NOT EXISTS categorie (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        famille_id INTEGER REFERENCES famille(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        barcode VARCHAR(100) UNIQUE,
        price DECIMAL(10, 2) NOT NULL,
        stock INTEGER DEFAULT 0,
        status VARCHAR(50) DEFAULT 'Disponible',
        image_url TEXT,
        categorie_id INTEGER REFERENCES categorie(id) ON DELETE CASCADE
      );
    `);
    console.log('Database schema updated successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Error updating schema:', err);
    process.exit(1);
  }
};

setup();
