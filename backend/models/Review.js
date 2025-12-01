const mongoose = require('mongoose');
const ReviewSchema = new mongoose.Schema({
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: Number,
    text: String,
    createdAt:{ type: Date, default: Date.now }
});
module.exports = mongoose.model('Review', ReviewSchema);
