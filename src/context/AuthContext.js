import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { userAPI } from '../utils/api';

// Auth Context for managing user authentication state
const AuthContext = createContext();

// Auth reducer function
const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_START':
            return {
                ...state,
                loading: true,
                error: null
            };

        case 'LOGIN_SUCCESS':
            return {
                ...state,
                loading: false,
                user: action.payload.user,
                token: action.payload.token,
                isAuthenticated: true,
                error: null
            };

        case 'LOGIN_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload,
                isAuthenticated: false
            };

        case 'LOGOUT':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: null
            };

        case 'REGISTER_START':
            return {
                ...state,
                loading: true,
                error: null
            };

        case 'REGISTER_SUCCESS':
            return {
                ...state,
                loading: false,
                error: null
            };

        case 'REGISTER_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        default:
            return state;
    }
};

// Initial state
const initialState = {
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: false,
    loading: false,
    error: null
};

// Auth Provider component
export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Load user data from localStorage on component mount
    useEffect(() => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');

        if (token && user) {
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: { token, user: JSON.parse(user) }
            });
        }
    }, []);

    // Login function
    const login = async (email, password) => {
        try {
            dispatch({ type: 'LOGIN_START' });

            const response = await userAPI.login({ email, password });
            
            // Save to localStorage
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));

            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: { token: response.token, user: response.user }
            });

            return response;
        } catch (error) {
            dispatch({
                type: 'LOGIN_FAILURE',
                payload: error.message
            });
            throw error;
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('cart'); // Clear cart on logout
        dispatch({ type: 'LOGOUT' });
    };

    // Register function
    const register = async (name, email, password) => {
        dispatch({ type: 'REGISTER_START' });
        
        try {
            const response = await userAPI.register({ name, email, password });
            dispatch({
                type: 'REGISTER_SUCCESS',
                payload: response
            });

            return response;
        } catch (error) {
            dispatch({
                type: 'REGISTER_FAILURE',
                payload: error.message
            });
            throw error;
        }
    };

    const value = {
        ...state,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
