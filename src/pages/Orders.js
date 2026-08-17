import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    Button,
    Paper,
    Chip,
    IconButton,
    CircularProgress
} from '@mui/material';
import {
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Schedule,
    ArrowBack,
    Info
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { orderAPI } from '../utils/api';

const Orders = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showNotification } = useNotification();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Calculate shipping charges
    const getShippingCharges = (totalPrice) => {
        if (totalPrice >= 500) {
            return 0; // Free shipping
        } else {
            return 50; // ₹50 shipping charge
        }
    };

    useEffect(() => {
        if (!user) {
            showNotification('Please login to view your orders', 'warning');
            navigate('/login');
            return;
        }

        fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await orderAPI.getUserOrders();
            setOrders(response.orders || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
            showNotification('Failed to fetch orders', 'error');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered':
                return 'success';
            case 'shipped':
                return 'info';
            case 'processing':
                return 'warning';
            case 'confirmed':
                return 'success';
            case 'cancelled':
                return 'error';
            case 'pending':
                return 'default';
            default:
                return 'default';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered':
                return <CheckCircle />;
            case 'shipped':
                return <LocalShipping />;
            case 'processing':
                return <Schedule />;
            case 'confirmed':
                return <CheckCircle />;
            case 'cancelled':
                return <Info />;
            case 'pending':
                return <ShoppingBag />;
            default:
                return <Info />;
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <CircularProgress size={60} sx={{ color: '#2E7D32' }} />
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton onClick={() => navigate('/profile')} sx={{ color: '#2E7D32' }}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    Order History
                </Typography>
            </Box>

            {orders.length === 0 ? (
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <ShoppingBag sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
                    <Typography variant="h5" gutterBottom>
                        No Orders Yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        You haven't placed any orders yet. Start shopping to see your order history here.
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/')}
                        sx={{
                            backgroundColor: '#2E7D32',
                            '&:hover': {
                                backgroundColor: '#1B5E20'
                            }
                        }}
                    >
                        Start Shopping
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {orders.map((order) => (
                        <Grid item xs={12} md={6} key={order._id}>
                            <Card sx={{ height: '100%', '&:hover': { boxShadow: 4 } }}>
                                <CardContent>
                                    {/* Order Header */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                            Order #{order._id.slice(-8).toUpperCase()}
                                        </Typography>
                                        <Chip
                                            label={order.status || 'confirmed'}
                                            color={getStatusColor(order.status)}
                                            size="small"
                                            icon={getStatusIcon(order.status)}
                                        />
                                    </Box>

                                    <Divider sx={{ mb: 2 }} />

                                    {/* Order Details */}
                                    <List dense>
                                        <ListItem>
                                            <ListItemIcon>
                                                <Schedule color="action" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Order Date"
                                                secondary={formatDate(order.date)}
                                            />
                                        </ListItem>

                                        
                                        <ListItem>
                                            <ListItemIcon>
                                                <Schedule color="action" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Order Date"
                                                secondary={formatDate(order.date)}
                                            />
                                        </ListItem>

                                        <ListItem>
                                            <ListItemIcon>
                                                <Info color="action" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Subtotal"
                                                secondary={`₹${order.total?.toFixed(2) || '0.00'}`}
                                            />
                                        </ListItem>

                                        <ListItem>
                                            <ListItemIcon>
                                                <LocalShipping color="action" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Shipping"
                                                secondary={getShippingCharges(order.total) === 0 ? 'Free' : `₹${getShippingCharges(order.total)}`}
                                            />
                                        </ListItem>

                                        <ListItem>
                                            <ListItemIcon>
                                                <Info color="action" />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary="Total Amount"
                                                secondary={`₹${(order.total + getShippingCharges(order.total)).toFixed(2) || '0.00'}`}
                                            />
                                        </ListItem>
                                    </List>

                                    <Divider sx={{ my: 2 }} />

                                    {/* Action Button */}
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        fullWidth
                                        sx={{ mt: 2 }}
                                        onClick={() => navigate(`/orders/${order._id}`)}
                                    >
                                        View Details
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    );
};

export default Orders;
