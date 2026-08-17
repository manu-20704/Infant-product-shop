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

// Order API calls
export const orderAPI = {
    // Create a new order
    createOrder: async (orderData) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/api/orders`, orderData, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    },

    // Get all orders for the logged-in user
    getOrders: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/orders`, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    },

    // Get order by ID
    getOrderById: async (orderId) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/api/orders/${orderId}`, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error fetching order:', error);
            throw error;
        }
    },

    // Update order status
    updateOrderStatus: async (orderId, status) => {
        try {
            const response = await axios.patch(
                `${API_BASE_URL}/api/orders/${orderId}/status`,
                { status },
                getAuthHeaders()
            );
            return response.data;
        } catch (error) {
            console.error('Error updating order status:', error);
            throw error;
        }
    },

    // Cancel order
    cancelOrder: async (orderId) => {
        try {
            const response = await axios.patch(
                `${API_BASE_URL}/api/orders/${orderId}/cancel`,
                {},
                getAuthHeaders()
            );
            return response.data;
        } catch (error) {
            console.error('Error cancelling order:', error);
            throw error;
        }
    }
};

export default orderAPI;
