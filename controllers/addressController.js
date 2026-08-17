const Address = require('../models/Address');

// Get all addresses for a user
const getAddresses = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const addresses = await Address.find({ user: userEmail }).sort({ isDefault: -1, createdAt: -1 });
        res.json(addresses);
    } catch (error) {
        console.error('Error fetching addresses:', error);
        res.status(500).json({ message: 'Error fetching addresses' });
    }
};

// Add a new address
const addAddress = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { name, phone, pincode, city, state, area, flatName, landmark, isDefault } = req.body;

        // Validate required fields
        if (!name || !phone || !pincode || !city || !state || !area) {
            return res.status(400).json({ message: 'Please fill all required fields' });
        }

        // If this is set as default, unset other default addresses
        if (isDefault) {
            await Address.updateMany(
                { user: userEmail, isDefault: true },
                { isDefault: false }
            );
        }

        const newAddress = new Address({
            user: userEmail,
            name,
            phone,
            pincode,
            city,
            state,
            area,
            flatName,
            landmark,
            isDefault: isDefault || false
        });

        const savedAddress = await newAddress.save();
        res.status(201).json(savedAddress);
    } catch (error) {
        console.error('Error adding address:', error);
        res.status(500).json({ message: 'Error adding address' });
    }
};

// Update an address
const updateAddress = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { id } = req.params;
        const { name, phone, pincode, city, state, area, flatName, landmark, isDefault } = req.body;

        // Find the address and verify it belongs to the user
        const address = await Address.findOne({ _id: id, user: userEmail });
        if (!address) {
            return res.status(404).json({ message: 'Address not found' });
        }

        // If this is set as default, unset other default addresses
        if (isDefault) {
            await Address.updateMany(
                { user: userEmail, isDefault: true, _id: { $ne: id } },
                { isDefault: false }
            );
        }

        // Update the address
        const updatedAddress = await Address.findByIdAndUpdate(
            id,
            { name, phone, pincode, city, state, area, flatName, landmark, isDefault },
            { new: true, runValidators: true }
        );

        res.json(updatedAddress);
    } catch (error) {
        console.error('Error updating address:', error);
        res.status(500).json({ message: 'Error updating address' });
    }
};

// Delete an address
const deleteAddress = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { id } = req.params;

        // Find the address and verify it belongs to the user
        const address = await Address.findOne({ _id: id, user: userEmail });
        if (!address) {
            return res.status(404).json({ message: 'Address not found' });
        }

        await Address.findByIdAndDelete(id);
        res.json({ message: 'Address deleted successfully' });
    } catch (error) {
        console.error('Error deleting address:', error);
        res.status(500).json({ message: 'Error deleting address' });
    }
};

// Set address as default
const setDefaultAddress = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { id } = req.params;

        // Find the address and verify it belongs to the user
        const address = await Address.findOne({ _id: id, user: userEmail });
        if (!address) {
            return res.status(404).json({ message: 'Address not found' });
        }

        // Unset all default addresses for this user
        await Address.updateMany(
            { user: userEmail, isDefault: true },
            { isDefault: false }
        );

        // Set this address as default
        await Address.findByIdAndUpdate(id, { isDefault: true });

        res.json({ message: 'Address set as default successfully' });
    } catch (error) {
        console.error('Error setting default address:', error);
        res.status(500).json({ message: 'Error setting default address' });
    }
};

module.exports = {
    getAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress
};
