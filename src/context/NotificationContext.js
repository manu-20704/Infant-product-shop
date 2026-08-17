import React, { createContext, useContext, useState } from 'react';

// Notification Context for managing popup notifications
const NotificationContext = createContext();

// Notification Provider component
export const NotificationProvider = ({ children }) => {
    const [notification, setNotification] = useState(null);

    // Show notification with message and type
    const showNotification = (message, type = 'info') => {
        setNotification({ message, type });

        // Auto-hide after 3 seconds
        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    // Hide notification manually
    const hideNotification = () => {
        setNotification(null);
    };

    const value = {
        notification,
        showNotification,
        hideNotification
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};

// Custom hook to use notification context
export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};
