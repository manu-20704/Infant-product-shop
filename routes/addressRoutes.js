const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
    getAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress
} = require('../controllers/addressController');

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/addresses - Get all addresses for the logged-in user
router.get('/', getAddresses);

// POST /api/addresses - Add a new address
router.post('/', addAddress);

// PUT /api/addresses/:id - Update an address
router.put('/:id', updateAddress);

// DELETE /api/addresses/:id - Delete an address
router.delete('/:id', deleteAddress);

// PATCH /api/addresses/:id/default - Set address as default
router.patch('/:id/default', setDefaultAddress);

module.exports = router;
