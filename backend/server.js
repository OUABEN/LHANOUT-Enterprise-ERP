const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const familleRoutes = require('./routes/familleRoutes');
const categorieRoutes = require('./routes/categorieRoutes');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/familles', familleRoutes);
app.use('/api/categories', categorieRoutes);
app.use('/api/entrepot', require('./routes/entrepotRoutes'));
app.use('/api/promotions', require('./routes/promotionRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
