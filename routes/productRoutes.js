const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById
} = require("../controllers/productController");

// Routes
router.post("/add", addProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);

module.exports = router;