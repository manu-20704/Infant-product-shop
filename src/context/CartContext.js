import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { productAPI } from '../utils/api';

// Cart Context for managing shopping cart state
const CartContext = createContext();

// Cart reducer function
const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TO_CART':
            // Check if item with same size already exists
            const existingItem = state.items.find(item => 
                item._id === action.payload._id && 
                item.selectedSize === action.payload.selectedSize
            );
            
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item._id === action.payload._id && 
                        item.selectedSize === action.payload.selectedSize
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }]
            };

case 'REMOVE_FROM_CART':
    return {
        ...state,
        items: state.items.filter(item => 
            !(item._id === action.payload.id && 
              (item.selectedSize === action.payload.selectedSize || 
               (!item.selectedSize && !action.payload.selectedSize)))
        )
    };

        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item._id === action.payload.id && 
                    (item.selectedSize === action.payload.selectedSize || 
                        (!item.selectedSize && !action.payload.selectedSize))
                        ? { ...item, quantity: action.payload.quantity }
                : item
        )
    };

        case 'CLEAR_CART':
            return {
                ...state,
                items: []
            };

        case 'SET_PRODUCTS':
            return {
                ...state,
                products: action.payload
            };

        default:
            return state;
    }
};

// Load initial state from localStorage
const getInitialState = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        try {
            return JSON.parse(savedCart);
        } catch (error) {
            console.error('Failed to parse cart from localStorage:', error);
        }
    }
    return {
        items: [],
        products: []
    };
};

// Initial state
const initialState = getInitialState();

// Cart Provider component
export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Save cart to localStorage whenever items change
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify({
            items: state.items,
            products: state.products
        }));
    }, [state.items, state.products]);

    // Clear cart when user logs out
    const clearCartOnLogout = () => {
        dispatch({ type: 'CLEAR_CART' });
        localStorage.removeItem('cart');
    };

    // Load products on component mount
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const products = await productAPI.getAll();
                dispatch({ type: 'SET_PRODUCTS', payload: products });
            } catch (error) {
                console.error('Failed to load products:', error);
            }
        };

        loadProducts();
    }, []);

    // Calculate total price
    const getTotalPrice = () => {
        return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    // Get total items count
    const getTotalItems = () => {
        return state.items.reduce((total, item) => total + item.quantity, 0);
    };

    // Get quantity of specific item
    const getItemQuantity = (productId, selectedSize = null) => {
        const item = state.items.find(item => {
            if (selectedSize) {
                return item._id === productId && item.selectedSize === selectedSize;
            }
            return item._id === productId && (!item.selectedSize || item.selectedSize === null);
        });
        return item ? item.quantity : 0;
    };

    // Get total quantity for product across all sizes
    const getTotalQuantityForProduct = (productId) => {
        const productItems = state.items.filter(item => item._id === productId);
        return productItems.reduce((total, item) => total + item.quantity, 0);
    };

    // Add item to cart
    const addToCart = (product) => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    };

    // Remove item from cart
    const removeFromCart = (productId, selectedSize = null) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: { id: productId, selectedSize } });
    };

    // Update item quantity
    const updateQuantity = (productId, quantity, selectedSize = null) => {
        if (quantity <= 0) {
            removeFromCart(productId, selectedSize);
        } else {
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity, selectedSize } });
        }
    };

    // Clear cart
    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
        localStorage.removeItem('cart');
    };

    const value = {
        ...state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        clearCartOnLogout,
        getTotalPrice,
        getTotalItems,
        getItemQuantity,
        getTotalQuantityForProduct
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

// Custom hook to use cart context
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
