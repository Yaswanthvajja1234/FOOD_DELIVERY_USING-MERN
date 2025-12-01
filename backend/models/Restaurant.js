// backend/models/Restaurant.js
const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  id: String,
  name: String,
  price: Number,
  desc: String,
  img: String,
  category: String
}, { _id: false }); // keep client-provided id if you want

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  items: [ItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', RestaurantSchema);
