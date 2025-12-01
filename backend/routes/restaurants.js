// backend/routes/restaurants.js
const express = require('express');
const router = express.Router();

// require the model (this ensures schema is registered)
const Restaurant = require('../models/Restaurant');

// GET /api/restaurants
router.get('/api/restaurants', async (req, res) => {
  try {
    const docs = await Restaurant.find().lean();
    res.json(docs);
  } catch (err) {
    console.error('GET /api/restaurants error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
