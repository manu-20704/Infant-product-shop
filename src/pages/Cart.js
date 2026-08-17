import React from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    IconButton,
    Button,
    Paper,
    Divider
} from '@mui/material';
import {
    Add,
    Remove,
    Delete
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const Cart = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { showNotification } = useNotification();
    const {
        items,
        getTotalPrice,
        updateQuantity,
        removeFromCart
    } = useCart();

    // Calculate shipping charges
    const getShippingCharges = () => {
        const totalPrice = getTotalPrice();
        if (totalPrice >= 500) {
            return 0; // Free shipping
        } else {
            return 50; // ₹50 shipping charge
        }
    };

    // Redirect to login if not authenticated
    React.useEffect(() => {
        if (!isAuthenticated) {
            showNotification('Please login to view your cart', 'warning');
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom>
                        Please Login to View Your Cart
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        You need to be logged in to view and manage your shopping cart.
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

    const handleQuantityChange = (productId, newQuantity, selectedSize = null) => {
        if (newQuantity <= 0) {
            // Remove item from cart when quantity is 0 or less
            removeFromCart(productId, selectedSize);
            showNotification('Item removed from cart', 'info');
        } else {
            updateQuantity(productId, newQuantity, selectedSize);
        }
    };

    const handleRemoveItem = (productId, selectedSize = null) => {
        removeFromCart(productId, selectedSize);
    };

    const handleCheckout = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        // Navigate to checkout page
        navigate('/checkout');
    };

    if (items.length === 0) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom>
                        Your cart is empty
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        Add some products to your cart to see them here
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/products')}
                        sx={{ mt: 2 }}
                    >
                        Continue Shopping
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                Shopping Cart
            </Typography>

            <Grid container spacing={4}>
                {/* Cart Items */}
                <Grid item xs={12} md={8}>
                    {items.map((item) => (
                        <Paper key={item._id} sx={{ p: 3, mb: 2, height: '120px', width: '100%', maxWidth: '800px', display: 'flex', alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                                {/* Product Image - Fixed Width */}
                                <Box sx={{ width: '120px', flexShrink: 0 }}>
                                    <Box
                                        component="img"
                                        src={item.image}
                                        alt={item.name}
                                        sx={{
                                            width: '100%',
                                            height: 80,
                                            objectFit: 'cover',
                                            borderRadius: 1,
                                            backgroundColor: '#f5f5f5'
                                        }}
                                    />
                                </Box>

                                {/* Product Details - Flexible Width */}
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold', textAlign: 'left' }}>
                                        {item.name}
                                    </Typography>
                                    <Typography color="text.secondary" variant="body2" sx={{ textAlign: 'left' }}>
                                        {item.category}
                                    </Typography>
                                    {item.selectedSize && (
                                        <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5, textAlign: 'left' }}>
                                            Size: {item.selectedSize}
                                        </Typography>
                                    )}
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'left' }}>
                                        ₹{item.price.toFixed(0)} each
                                    </Typography>
                                </Box>

                                {/* Right Side Controls - Fixed Width Container */}
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                                    {/* Quantity Controls - Fixed Width */}
                                    <Box sx={{ width: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                                        <IconButton
                                            onClick={() => handleQuantityChange(item._id, item.quantity - 1, item.selectedSize)}
                                            size="small"
                                            sx={{ color: 'error.main' }}
                                        >
                                            <Remove />
                                        </IconButton>
                                        <Typography sx={{ width: '30px', textAlign: 'center', fontWeight: 'bold' }}>
                                            {item.quantity}
                                        </Typography>
                                        <IconButton
                                            onClick={() => handleQuantityChange(item._id, item.quantity + 1, item.selectedSize)}
                                            size="small"
                                            sx={{ color: 'success.main' }}
                                        >
                                            <Add />
                                        </IconButton>
                                    </Box>

                                    {/* Price - Fixed Width */}
                                    <Box sx={{ width: '100px', textAlign: 'center' }}>
                                        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                                            ₹{(item.price * item.quantity).toFixed(0)}
                                        </Typography>
                                    </Box>

                                    {/* Delete Button - Fixed Width */}
                                    <Box sx={{ width: '50px', textAlign: 'center' }}>
                                        <IconButton
                                            onClick={() => handleRemoveItem(item._id, item.selectedSize)}
                                            sx={{ color: 'error.main' }}
                                            size="small"
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Box>
                                </Box>
                            </Box>
                        </Paper>
                    ))}
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Order Summary
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography>Subtotal</Typography>
                                <Typography>₹{getTotalPrice().toFixed(0)}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography>Shipping</Typography>
                                <Typography>
                                    {getShippingCharges() === 0 ? 'Free' : `₹${getShippingCharges()}`}
                                </Typography>
                            </Box>
                            <Divider sx={{ my: 2 }} />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography variant="h6">Total</Typography>
                                <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                                    ₹{(getTotalPrice() + getShippingCharges()).toFixed(0)}
                                </Typography>
                            </Box>
                        </Box>
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleCheckout}
                            sx={{
                                backgroundColor: '#2E7D32',
                                '&:hover': { backgroundColor: '#1B5E20' }
                            }}
                        >
                            Proceed
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Cart;
