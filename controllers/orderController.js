const Order = require("../models/Order");

// Place order
exports.placeOrder = async (req, res) => {
    try {
        const { items, totalAmount, deliveryAddress, paymentMethod, status } = req.body;
        const userEmail = req.user.email;

        const order = new Order({
            user: userEmail,
            items,
            total: totalAmount,
            deliveryAddress,
            paymentMethod,
            status: status || 'pending',
            date: new Date()
        });

        await order.save();

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        console.error('Place order error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get all orders
exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
    try {
        const userEmail = req.user.email;
        
        const orders = await Order.find({ user: userEmail })
            .populate('deliveryAddress')
            .sort({ date: -1 });

        res.json({ orders });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const userEmail = req.user.email;
        
        const order = await Order.findOne({ _id: id, user: userEmail })
            .populate('deliveryAddress');

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.json({ order });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const userEmail = req.user.email;
        
        const order = await Order.findOne({ _id: id, user: userEmail });
        
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }
        
        // Check if order is within 24 hours
        const orderDate = new Date(order.date);
        const now = new Date();
        const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
        
        if (hoursDiff > 24) {
            return res.status(400).json({ error: "Order cannot be cancelled after 24 hours" });
        }
        
        // Check if order can be cancelled (not processing, shipped, or delivered)
        if (['processing', 'shipped', 'delivered'].includes(order.status)) {
            return res.status(400).json({ error: "Order cannot be cancelled once it's being processed" });
        }
        
        order.status = 'cancelled';
        await order.save();
        
        res.json({
            message: "Order cancelled successfully",
            order
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};