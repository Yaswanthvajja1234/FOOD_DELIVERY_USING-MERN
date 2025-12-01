const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [{ name:String, price:Number, qty:Number }],
    total: Number,
    status: { type: String, enum: ['placed','accepted','preparing','on_the_way','delivered','cancelled'], default: 'placed' },
    createdAt:{ type: Date, default: Date.now },
    etaMinutes: Number
});
module.exports = mongoose.model('Order', OrderSchema);
