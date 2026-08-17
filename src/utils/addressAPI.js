import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Get auth token from localStorage
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
};

// Address API calls
export const addressAPI = {
    // Get all addresses for the logged-in user
    getAddresses: async () => {
        try {
            console.log('Making GET request to:', `${API_BASE_URL}/api/addresses`);
            const headers = getAuthHeaders();
            console.log('Headers:', headers);
            const response = await axios.get(`${API_BASE_URL}/api/addresses`, headers);
            console.log('GET response:', response);
            console.log('Response data:', response.data);
            return response.data;
        } catch (error) {
            console.error('Error fetching addresses:', error);
            if (error.response) {
                console.error('Error response:', error.response.data);
                console.error('Error status:', error.response.status);
            }
            throw error;
        }
    },

    // Add a new address
    addAddress: async (addressData) => {
        try {
            console.log('Making POST request to:', `${API_BASE_URL}/api/addresses`);
            console.log('Address data:', addressData);
            const headers = getAuthHeaders();
            console.log('Headers:', headers);
            const response = await axios.post(`${API_BASE_URL}/api/addresses`, addressData, headers);
            console.log('POST response:', response);
            return response.data;
        } catch (error) {
            console.error('Error adding address:', error);
            if (error.response) {
                console.error('Error response:', error.response.data);
                console.error('Error status:', error.response.status);
            }
            throw error;
        }
    },

    // Update an existing address
    updateAddress: async (id, addressData) => {
        try {
            const response = await axios.put(`${API_BASE_URL}/api/addresses/${id}`, addressData, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error updating address:', error);
            throw error;
        }
    },

    // Delete an address
    deleteAddress: async (id) => {
        try {
            const response = await axios.delete(`${API_BASE_URL}/api/addresses/${id}`, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error deleting address:', error);
            throw error;
        }
    },

    // Set address as default
    setDefaultAddress: async (id) => {
        try {
            const response = await axios.patch(`${API_BASE_URL}/api/addresses/${id}/default`, {}, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error setting default address:', error);
            throw error;
        }
    }
};
