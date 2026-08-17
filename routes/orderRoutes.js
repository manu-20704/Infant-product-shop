const express = require("express");

const router = express.Router();



const {

    placeOrder,

    getOrders,

    getUserOrders,

    getOrderById,

    cancelOrder

} = require("../controllers/orderController");



// Middleware to protect user orders route (JWT authentication)
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Routes

router.post("/", authMiddleware, placeOrder);

router.get("/", authMiddleware, getUserOrders);

router.get("/:id", authMiddleware, getOrderById);

router.put("/:id/cancel", authMiddleware, cancelOrder);

router.get("/all", getOrders);



module.exports = router;