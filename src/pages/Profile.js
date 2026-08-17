import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider,
    Button,
    Avatar,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    IconButton
} from '@mui/material';
import {
    Person,
    Email,
    Phone,
    ShoppingBag,
    Favorite,
    LocationOn,
    HeadsetMic,
    Help,
    Description,
    Info,
    Logout,
    Edit,
    History
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { userAPI } from '../utils/api';

const Profile = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { showNotification } = useNotification();
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editField, setEditField] = useState('');
    const [editValue, setEditValue] = useState('');
    const [phoneNumber, setPhoneNumber] = useState(user?.phone || '');
    const [customerCareDialogOpen, setCustomerCareDialogOpen] = useState(false);

    // Redirect to login if not authenticated
    React.useEffect(() => {
        if (!user) {
            showNotification('Please login to view your profile', 'warning');
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom>
                        Please Login to View Your Profile
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        You need to be logged in to view and manage your profile.
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/login')}
                        sx={{
                            backgroundColor: '#2E7D32',
                            '&:hover': {
                                backgroundColor: '#1B5E20'
                            }
                        }}
                    >
                        Login
                    </Button>
                </Paper>
            </Container>
        );
    }

    const handleEditClick = (field, currentValue) => {
        setEditField(field);
        setEditValue(currentValue);
        setEditDialogOpen(true);
    };

    const handleSaveEdit = async () => {
        try {
            const updateData = {};
            
            if (editField === 'Name') {
                updateData.name = editValue;
            } else if (editField === 'Phone Number') {
                updateData.phone = editValue;
                setPhoneNumber(editValue);
            }

            const response = await userAPI.updateProfile(updateData);
            
            // Update user data in localStorage
            const updatedUser = { ...user, ...response.user };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            
            showNotification(`${editField} updated successfully`, 'success');
            setEditDialogOpen(false);
            setEditField('');
            setEditValue('');
            
            // Force a re-render by updating the window
            window.location.reload();
            
        } catch (error) {
            console.error('Error updating profile:', error);
            showNotification('Failed to update profile', 'error');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        showNotification('Logged out successfully', 'info');
    };

    const menuItems = [
        // User Information
        {
            title: 'User Information',
            items: [
                {
                    icon: <Person />,
                    primary: 'Name',
                    secondary: user.name || 'Not provided',
                    action: () => handleEditClick('Name', user.name || '')
                },
                {
                    icon: <Email />,
                    primary: 'Email',
                    secondary: user.email || 'Not provided',
                    action: () => showNotification('Email cannot be changed as it is used for login', 'info')
                },
                {
                    icon: <Phone />,
                    primary: 'Phone Number',
                    secondary: phoneNumber || 'Not provided',
                    action: () => handleEditClick('Phone Number', phoneNumber || '')
                }
            ]
        },
        // Shopping
        {
            title: 'Shopping',
            items: [
                {
                    icon: <History />,
                    primary: 'Order History',
                    secondary: 'View your past orders',
                    action: () => navigate('/orders')
                },
                {
                    icon: <Favorite />,
                    primary: 'Wishlist',
                    secondary: 'View your saved items',
                    action: () => navigate('/wishlist')
                },
                {
                    icon: <LocationOn />,
                    primary: 'Saved Addresses',
                    secondary: 'Manage your delivery addresses',
                    action: () => navigate('/addresses')
                }
            ]
        },
        // Support
        {
            title: 'Support',
            items: [
                {
                    icon: <HeadsetMic />,
                    primary: 'Customer Care',
                    secondary: 'To Contact us',
                    action: () => setCustomerCareDialogOpen(true)
                },
                {
                    icon: <Help />,
                    primary: 'FAQs',
                    secondary: 'Frequently Asked Questions',
                    action: () => navigate('/faq')
                },
                {
                    icon: <Description />,
                    primary: 'Terms & Conditions',
                    secondary: 'Read our terms and conditions',
                    action: () => navigate('/terms')
                },
                {
                    icon: <Info />,
                    primary: 'About Us',
                    secondary: 'Learn more about our company',
                    action: () => navigate('/about')
                }
            ]
        }
    ];

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Profile Header */}
            <Paper sx={{ p: 4, mb: 4, textAlign: 'center' }}>
                <Avatar
                    sx={{
                        width: 80,
                        height: 80,
                        mx: 'auto',
                        mb: 2,
                        backgroundColor: '#2E7D32',
                        fontSize: '32px'
                    }}
                >
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </Avatar>
                <Typography variant="h4" gutterBottom>
                    {user.name || 'User Profile'}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Welcome to your profile dashboard
                </Typography>
            </Paper>

            {/* Profile Options */}
            <Grid container spacing={3}>
                {menuItems.map((section, sectionIndex) => (
                    <Grid item xs={12} md={4} key={sectionIndex}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent sx={{ pb: 1 }}>
                                <Typography variant="h6" gutterBottom color="primary">
                                    {section.title}
                                </Typography>
                                <List dense>
                                    {section.items.map((item, itemIndex) => (
                                        <React.Fragment key={itemIndex}>
                                            <ListItem
                                                button
                                                onClick={item.action}
                                                sx={{
                                                    borderRadius: 1,
                                                    '&:hover': {
                                                        backgroundColor: 'rgba(46, 125, 50, 0.04)'
                                                    }
                                                }}
                                            >
                                                <ListItemIcon sx={{ color: '#2E7D32' }}>
                                                    {item.icon}
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={item.primary}
                                                    secondary={item.secondary}
                                                    primaryTypographyProps={{
                                                        fontWeight: 'medium'
                                                    }}
                                                />
                                                {section.title === 'User Information' && (item.primary !== 'Email') && (
                                                    <IconButton size="small">
                                                        <Edit fontSize="small" />
                                                    </IconButton>
                                                )}
                                            </ListItem>
                                            {itemIndex < section.items.length - 1 && (
                                                <Divider variant="inset" component="li" />
                                            )}
                                        </React.Fragment>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Logout Button */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
                <Button
                    variant="outlined"
                    color="error"
                    size="large"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    sx={{
                        px: 4,
                        py: 1.5,
                        borderColor: '#d32f2f',
                        color: '#d32f2f',
                        '&:hover': {
                            backgroundColor: '#d32f2f',
                            color: 'white'
                        }
                    }}
                >
                    Logout
                </Button>
            </Box>

            {/* Edit Dialog */}
            <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
                <DialogTitle>Edit {editField}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label={editField}
                        type="text"
                        fullWidth
                        variant="outlined"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        sx={{ mt: 2 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleSaveEdit} variant="contained">
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog 
                open={customerCareDialogOpen}
                onClose={() => setCustomerCareDialogOpen(false)}
                maxWidth="sm"
                PaperProps={{
                    sx: {
                        p: 4,
                        borderRadius: 2,
                        backgroundColor: 'white'
                    }
                }}
            >
                <DialogTitle>
                    Customer Care
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                        For customer support, please contact us at:
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 2 }}>
                        infantproductshop@gmail.com
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        +91 9876543210
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setCustomerCareDialogOpen(false)}>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Profile;
