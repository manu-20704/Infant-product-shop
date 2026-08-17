const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

// Get user's wishlist
exports.getWishlist = async (req, res) => {
    try {
        console.log('JWT User:', req.user);
        const userEmail = req.user.email; // Get user email from JWT token
        console.log('User email:', userEmail);
        
        let wishlist = await Wishlist.findOne({ user: userEmail }).populate('items.product');
        console.log('Found wishlist:', wishlist);
        
        if (!wishlist) {
            // Create empty wishlist for user
            console.log('Creating new wishlist for user:', userEmail);
            wishlist = new Wishlist({ user: userEmail, items: [] });
            await wishlist.save();
            await wishlist.populate('items.product');
        }

        res.json(wishlist);
    } catch (error) {
        console.error('Get wishlist error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Add item to wishlist
exports.addToWishlist = async (req, res) => {
    try {
        console.log('Add to wishlist - JWT User:', req.user);
        const userEmail = req.user.email;
        const { productId } = req.body;
        console.log('Adding product to wishlist:', productId, 'for user:', userEmail);

        // Check if product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Find or create user's wishlist
        let wishlist = await Wishlist.findOne({ user: userEmail });
        if (!wishlist) {
            console.log('Creating new wishlist for user:', userEmail);
            wishlist = new Wishlist({ user: userEmail, items: [] });
        }

        // Check if product already in wishlist
        const existingItem = wishlist.items.find(item => 
            item.product.toString() === productId
        );
        
        if (existingItem) {
            return res.status(400).json({ message: "Product already in wishlist" });
        }

        // Add product to wishlist
        wishlist.items.push({ product: productId });
        await wishlist.save();
        console.log('Wishlist saved:', wishlist);

        // Return updated wishlist with populated products
        await wishlist.populate('items.product');
        console.log('Wishlist populated:', wishlist);
        res.json(wishlist);

    } catch (error) {
        console.error('Add to wishlist error:', error);
        res.status(500).json({ error: error.message });
    }
};

// Remove item from wishlist
exports.removeFromWishlist = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { productId } = req.params;

        let wishlist = await Wishlist.findOne({ user: userEmail });
        if (!wishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }

        // Remove product from wishlist
        wishlist.items = wishlist.items.filter(item => 
            item.product.toString() !== productId
        );

        await wishlist.save();
        await wishlist.populate('items.product');
        res.json(wishlist);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Clear wishlist
exports.clearWishlist = async (req, res) => {
    try {
        const userEmail = req.user.email;

        let wishlist = await Wishlist.findOne({ user: userEmail });
        if (!wishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }

        wishlist.items = [];
        await wishlist.save();
        await wishlist.populate('items.product');
        res.json(wishlist);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
