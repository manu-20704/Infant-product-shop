const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    user: {
        type: String,
        required: true
    },
    items: [{
        _id: String,
        name: String,
        price: Number,
        quantity: Number,
        image: String,
        category: String,
        selectedSize: String
    }],
    total: {
        type: Number,
        required: true
    },
    deliveryAddress: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Address',
        required: true
    },
    paymentMethod: {
        type: String,
        enum: ['cod', 'upi'],
        required: true
    },
    status: {
        type: String,
        enum: ['confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'confirmed'
    },
    date: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model("Order", orderSchema);