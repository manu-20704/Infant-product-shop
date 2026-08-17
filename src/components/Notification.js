import React from 'react';
import {
    Snackbar,
    Alert,
    Slide
} from '@mui/material';
import { useNotification } from '../context/NotificationContext';

// Slide transition for the notification
const SlideTransition = (props) => {
    return <Slide {...props} direction="up" />;
};

const Notification = () => {
    const { notification, hideNotification } = useNotification();

    if (!notification) {
        return null;
    }

    const getAlertSeverity = (type) => {
        switch (type) {
            case 'success':
                return 'success';
            case 'error':
                return 'error';
            case 'warning':
                return 'warning';
            case 'info':
            default:
                return 'info';
        }
    };

    return (
        <Snackbar
            open={true}
            autoHideDuration={3000}
            onClose={hideNotification}
            TransitionComponent={SlideTransition}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'center'
            }}
            sx={{
                bottom: 80, // Position above the cart badge area
                '& .MuiSnackbar-root': {
                    transform: 'translateY(-20px)'
                }
            }}
        >
            <Alert
                onClose={hideNotification}
                severity={getAlertSeverity(notification.type)}
                sx={{
                    width: '100%',
                    minWidth: '300px',
                    maxWidth: '500px',
                    boxShadow: 3,
                    '& .MuiAlert-message': {
                        fontWeight: 'medium'
                    }
                }}
            >
                {notification.message}
            </Alert>
        </Snackbar>
    );
};

export default Notification;
