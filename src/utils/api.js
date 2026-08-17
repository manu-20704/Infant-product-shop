// API utility for connecting with backend
const API_BASE_URL = 'http://localhost:5000/api';

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
        defaultOptions.headers.Authorization = `Bearer ${token}`;
    }

    const config = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers,
        },
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'API call failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

// User API calls
export const userAPI = {
    register: (userData) => apiCall('/users/register', {
        method: 'POST',
        body: JSON.stringify(userData),
    }),
    
    login: (credentials) => apiCall('/users/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    }),
    updateProfile: (profileData) => apiCall('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData),
    }),
};

// Product API calls
export const productAPI = {
    getAll: () => apiCall('/products'),
    getById: (id) => apiCall(`/products/${id}`),
};

// Order API calls
export const orderAPI = {
    placeOrder: (orderData) => apiCall('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
    }),
    
    getAll: () => apiCall('/orders/all'),
    getUserOrders: () => apiCall('/orders'),
    getOrderById: (id) => apiCall(`/orders/${id}`),
    cancelOrder: (id) => apiCall(`/orders/${id}/cancel`, {
        method: 'PUT',
    }),
};

// Wishlist API calls
export const wishlistAPI = {
    get: () => apiCall('/wishlist'),
    add: (productId) => apiCall('/wishlist/add', {
        method: 'POST',
        body: JSON.stringify({ productId }),
    }),
    
    remove: (productId) => apiCall(`/wishlist/remove/${productId}`, {
        method: 'DELETE',
    }),
    
    clear: () => apiCall('/wishlist/clear', {
        method: 'DELETE',
    }),
};
