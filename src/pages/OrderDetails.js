import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    Button,
    Paper,
    Chip,
    IconButton,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    RadioGroup,
    FormControlLabel,
    Radio
} from '@mui/material';
import {
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Schedule,
    ArrowBack,
    Info,
    Person,
    Phone,
    LocationOn
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { orderAPI } from '../utils/api';

const OrderDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useAuth();
    const { showNotification } = useNotification();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cancellingOrder, setCancellingOrder] = useState(false);
    const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
    const [cancelReason, setCancelReason] = useState('');

    useEffect(() => {
        if (!user) {
            showNotification('Please login to view order details', 'warning');
            navigate('/login');
            return;
        }

        if (!id) {
            showNotification('Invalid order ID', 'error');
            navigate('/orders');
            return;
        }

        fetchOrderDetails();
    }, [user, id]);

    const fetchOrderDetails = async () => {
        try {
            setLoading(true);
            const response = await orderAPI.getOrderById(id);
            setOrder(response.order);
        } catch (error) {
            console.error('Error fetching order details:', error);
            showNotification('Failed to fetch order details', 'error');
            navigate('/orders');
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
            default:
                return <Info />;
        }
    };

    const canCancelOrder = () => {
        if (!order) return false;
        
        // Check if order is within 24 hours
        const orderDate = new Date(order.date);
        const now = new Date();
        const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
        
        // Can cancel if within 24 hours and not processing/shipped/delivered
        return hoursDiff <= 24 && ['confirmed'].includes(order.status);
    };

    const handleCancelOrder = () => {
        if (!canCancelOrder()) {
            showNotification('Order cannot be cancelled', 'error');
            return;
        }
        
        // Show cancellation reason dialog
        setCancelDialogOpen(true);
    };

    const handleConfirmCancel = async () => {
        if (!cancelReason.trim()) {
            showNotification('Please select a cancellation reason', 'warning');
            return;
        }

        try {
            setCancellingOrder(true);
            setCancelDialogOpen(false);
            
            await orderAPI.cancelOrder(order._id, { reason: cancelReason });
            setOrder(prev => ({ ...prev, status: 'cancelled' }));
            showNotification('Order cancelled successfully', 'success');
            setCancelReason('');
        } catch (error) {
            console.error('Error cancelling order:', error);
            showNotification('Failed to cancel order', 'error');
        } finally {
            setCancellingOrder(false);
        }
    };

    const handleCancelDialogClose = () => {
        setCancelDialogOpen(false);
        setCancelReason('');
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

    const getPaymentMethodLabel = (method) => {
        switch (method) {
            case 'cod':
                return 'Cash on Delivery';
            case 'upi':
                return 'UPI';
            default:
                return method;
        }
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

    if (!order) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="error">
                        Order not found
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/orders')}
                        sx={{ mt: 2 }}
                    >
                        Back to Orders
                    </Button>
                </Box>
            </Container>
        );
    }

    const subtotal = order?.total || 0;
const shipping = subtotal <= 499 ? 50 : 0;
const finalTotal = subtotal + shipping;

    return (
        <>
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Header */}
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton onClick={() => navigate('/orders')} sx={{ color: '#2E7D32' }}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    Order Details
                </Typography>
            </Box>

            <Grid container spacing={4}>
                {/* Order Information */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3, mb: 3 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                            Order Information
                        </Typography>
                        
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
                                    <Info color="action" />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Payment Method"
                                    secondary={getPaymentMethodLabel(order.paymentMethod)}
                                />
                            </ListItem>

                            <ListItem>
                                <ListItemIcon>
                                    <ShoppingBag color="action" />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Total Items"
                                    secondary={`${order.items?.length || 0} items`}
                                />
                            </ListItem>

                            <ListItem>
                                <ListItemIcon>
                                    <Info color="action" />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Total Amount"
                                    secondary={`₹${order.total?.toFixed(2) || '0.00'}`}
                                />
                            </ListItem>
                        </List>
                    </Paper>
                </Grid>

                {/* Order Items */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 4, mb: 3, width: '350px' }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                            Order Items
                        </Typography>

                        <List>
                            {order.items?.map((item, index) => (
                                <React.Fragment key={index}>
                                    <ListItem sx={{ py: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                            <Box
                                                component="img"
                                                src={item.image}
                                                alt={item.name}
                                                sx={{
                                                    width: 60,
                                                    height: 60,
                                                    objectFit: 'cover',
                                                    borderRadius: 1,
                                                    mr: 2
                                                }}
                                            />
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                    {item.name}
                                                </Typography>
                                                {item.selectedSize && (
                                                    <Typography variant="body2" color="text.secondary">
                                                        Size: {item.selectedSize}
                                                    </Typography>
                                                )}
                                                <Typography variant="body2" color="text.secondary">
                                                    ₹{item.price?.toFixed(2)} x {item.quantity}
                                                </Typography>
                                            </Box>
                                            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                ₹{(item.price * item.quantity).toFixed(2)}
                                            </Typography>
                                        </Box>
                                    </ListItem>
                                    {index < order.items.length - 1 && <Divider />}
                                </React.Fragment>
                            ))}
                        </List>

                        <Divider sx={{ my: 2 }} />

                        {/* Subtotal */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Subtotal</Typography>
                            <Typography>₹{subtotal.toFixed(2)}</Typography>
                        </Box>
                        
                        {/* Shipping */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Shipping</Typography>
                            <Typography>
                                {shipping === 0 ? 'Free' : `₹${shipping}`}
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 1.5 }} />
                        {/* Total */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                Total Amount
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                ₹{finalTotal.toFixed(2)}
    </Typography>
</Box>
                    </Paper>
                </Grid>

                {/* Delivery Address */}
                <Grid item xs={12}>
                    <Paper sx={{p: 3,mb: 3,minHeight: 280,width: '350px'}}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                            Delivery Address
                        </Typography>

                        {order.deliveryAddress ? (
                            <Box>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
                                    <Person sx={{ mr: 1, color: '#2E7D32', fontSize: 20, flexShrink: 0 }} />
                                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                        {order.deliveryAddress.name}
                                    </Typography>
                                </Box>
                                
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
                                    <Phone sx={{ mr: 1, color: '#2E7D32', fontSize: 18 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        {order.deliveryAddress.phone}
                                    </Typography>
                                </Box>
                                
                                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                                    <LocationOn sx={{ mr: 1, color: '#2E7D32', fontSize: 18, mt: 0.5, flexShrink: 0 }} />
                                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                                        {order.deliveryAddress.flatName && `${order.deliveryAddress.flatName}, `}
                                        {order.deliveryAddress.area}, {order.deliveryAddress.city}
                                        {order.deliveryAddress.landmark && ` (Near ${order.deliveryAddress.landmark})`}
                                        <br />
                                        {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                                    </Typography>
                                </Box>
                            </Box>
                        ) : (
                            <Typography variant="body2" color="text.secondary">
                                Address information not available
                            </Typography>
                        )}
                    </Paper>

                {/* Cancel Order Button */}
                {canCancelOrder() && (
                    <Box sx={{ textAlign: 'center', mt: 2 }}>
                        <Button
                            variant="outlined"
                            color="error"
                            size="large"
                            onClick={handleCancelOrder}
                            disabled={cancellingOrder}
                            startIcon={<Info />}
                            sx={{ 
                                borderColor: '#d32f2f',
                                color: '#d32f2f',
                                '&:hover': { 
                                    borderColor: '#b71c1c',
                                    backgroundColor: '#d32f2f',
                                    color: 'white'
                                }
                            }}
                        >
                            {cancellingOrder ? 'Cancelling...' : 'Cancel Order'}
                        </Button>
                    </Box>
                )}
                </Grid>
            </Grid>
        </Container>

        {/* Cancellation Reason Dialog */}
        <Dialog open={cancelDialogOpen} onClose={handleCancelDialogClose} maxWidth="sm" fullWidth>
            <DialogTitle>Cancel Order</DialogTitle>
            <DialogContent>
                <Typography variant="body1" sx={{ mb: 2 }}>
                    Please select a reason for cancellation:
                </Typography>
                <RadioGroup
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                >
                    <FormControlLabel value="ordered_by_mistake" control={<Radio />} label="Ordered by mistake" />
                    <FormControlLabel value="changed_mind" control={<Radio />} label="Changed mind" />
                    <FormControlLabel value="found_better_price" control={<Radio />} label="Found better price elsewhere" />
                    <FormControlLabel value="delivery_issue" control={<Radio />} label="Delivery issue" />
                    <FormControlLabel value="other" control={<Radio />} label="Other reason" />
                </RadioGroup>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancelDialogClose} color="primary">
                    Keep Order
                </Button>
                <Button onClick={handleConfirmCancel} color="error" variant="contained">
                    Cancel Order
                </Button>
            </DialogActions>
        </Dialog>
        </>
    );
};

export default OrderDetails;
