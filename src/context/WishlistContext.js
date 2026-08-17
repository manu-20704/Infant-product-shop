import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { wishlistAPI } from '../utils/api';
import { useAuth } from './AuthContext';

// Wishlist Context for managing wishlist state
const WishlistContext = createContext();

// Wishlist reducer function
const wishlistReducer = (state, action) => {
    switch (action.type) {
        case 'SET_WISHLIST':
            return {
                ...state,
                items: action.payload.items || [],
                loading: false
            };

        case 'ADD_TO_WISHLIST':
            return {
                ...state,
                items: action.payload.items || []
            };

        case 'REMOVE_FROM_WISHLIST':
            return {
                ...state,
                items: action.payload.items || []
            };

        case 'CLEAR_WISHLIST':
            return {
                ...state,
                items: action.payload.items || []
            };

        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload
            };

        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload,
                loading: false
            };

        default:
            return state;
    }
};

// Initial state
const initialState = {
    items: [],
    loading: false,
    error: null
};

// Wishlist Provider component
export const WishlistProvider = ({ children }) => {
    const [state, dispatch] = useReducer(wishlistReducer, initialState);
    const { isAuthenticated } = useAuth();

    // Load wishlist when user is authenticated
    useEffect(() => {
        if (isAuthenticated) {
            loadWishlist();
        } else {
            // Clear wishlist when user logs out
            dispatch({ type: 'SET_WISHLIST', payload: { items: [] } });
        }
    }, [isAuthenticated]);

    // Load wishlist from API
    const loadWishlist = async () => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const wishlist = await wishlistAPI.get();
            console.log('Wishlist data received:', wishlist);
            console.log('Wishlist items:', wishlist.items);
            console.log('Wishlist items length:', wishlist.items?.length);
            console.log('First item structure:', wishlist.items?.[0]);
            dispatch({ type: 'SET_WISHLIST', payload: wishlist });
        } catch (error) {
            console.error('Wishlist load error:', error);
            dispatch({ type: 'SET_ERROR', payload: error.message });
        }
    };

    // Add item to wishlist
    const addToWishlist = async (productId) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const wishlist = await wishlistAPI.add(productId);
            console.log('Wishlist after add:', wishlist);
            dispatch({ type: 'SET_WISHLIST', payload: wishlist });
        } catch (error) {
            console.error('Wishlist add error:', error);
            dispatch({ type: 'SET_ERROR', payload: error.message });
            throw error;
        }
    };

    // Remove item from wishlist
    const removeFromWishlist = async (productId) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const wishlist = await wishlistAPI.remove(productId);
            dispatch({ type: 'SET_WISHLIST', payload: wishlist });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.message });
            throw error;
        }
    };

    // Clear wishlist
    const clearWishlist = async () => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });
            const wishlist = await wishlistAPI.clear();
            dispatch({ type: 'SET_WISHLIST', payload: wishlist });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.message });
            throw error;
        }
    };

    // Check if product is in wishlist
    const isInWishlist = (productId) => {
        if (!productId) return false;
        return state.items.some(item => item.product && item.product._id === productId);
    };

    // Get wishlist items count
    const getWishlistCount = () => {
        return state.items.length;
    };

    const value = {
        ...state,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
        loadWishlist,
        isInWishlist,
        getWishlistCount
    };

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
};

// Custom hook to use wishlist context
export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
