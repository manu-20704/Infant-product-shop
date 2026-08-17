import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Paper,
    Grid,
    Button,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    Box,
    Card,
    CardContent,
    Divider,
    CircularProgress,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField
} from '@mui/material';
import { Add, Person, Phone, LocationOn } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { addressAPI } from '../utils/addressAPI';
import { orderAPI } from '../utils/api';

const Checkout = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showNotification } = useNotification();
    const cartContext = useCart();

    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [loading, setLoading] = useState(false);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [isCartReady, setIsCartReady] = useState(false);
    const [addAddressDialogOpen, setAddAddressDialogOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        pincode: '',
        city: '',
        state: '',
        area: '',
        flatName: '',
        landmark: '',
        isDefault: false
    });

    // Calculate shipping charges
    const getShippingCharges = () => {
        const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (totalPrice >= 500) {
            return 0; // Free shipping
        } else {
            return 50; // ₹50 shipping charge
        }
    };

    // SAFE CART DATA
    const items = Array.isArray(cartContext?.items) ? cartContext.items : [];
    const getTotalPrice = cartContext?.getTotalPrice || (() => 0);
    const clearCart = cartContext?.clearCart || (() => {});

    const fetchAddresses = async () => {
        try {
            setLoading(true);
            console.log('Fetching addresses...');
            const data = await addressAPI.getAddresses();
            console.log('API Response data:', data);
            console.log('Setting addresses:', data);
            setAddresses(data);

            if (data.length > 0) {
                console.log('Auto-selecting first address:', data[0]._id);
                setSelectedAddress(data[0]._id);
            } else {
                console.log('No addresses found');
                setSelectedAddress('');
            }
        } catch (error) {
            console.error('Error fetching addresses:', error);
            
            // Handle authentication errors specifically
            if (error.response?.status === 401) {
                console.log('Authentication error, redirecting to login');
                showNotification('Please log in to continue', 'warning');
                navigate('/login');
                return;
            }
            
            showNotification('Failed to load addresses', 'error');
            setAddresses([]);
            setSelectedAddress('');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (!cartContext) {
            navigate('/cart');
            return;
        }

        setIsCartReady(true);

        if ((items?.length ?? 0) === 0) {
            navigate('/cart');
            return;
        }

        // Check if token exists
        const token = localStorage.getItem('token');
        console.log('Token exists:', !!token);
        console.log('User:', user);
        
        if (!token) {
            console.log('No token found, redirecting to login');
            showNotification('Please log in to continue', 'warning');
            navigate('/login');
            return;
        }
        
        fetchAddresses();
    }, [user, cartContext, items, navigate]);

    if (!isCartReady || !cartContext) {
        return (
            <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Loading cart...</Typography>
            </Container>
        );
    }

    const handlePlaceOrder = async () => {
        if (!selectedAddress) {
            showNotification('Please select delivery address', 'warning');
            return;
        }

        if (!paymentMethod) {
            showNotification('Please select payment option', 'warning');
            return;
        }

        if ((items?.length ?? 0) === 0) {
            navigate('/cart');
            return;
        }

        try {
            setPlacingOrder(true);

            const orderData = {
                items: items.map(item => ({
                    productId: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    selectedSize: item.selectedSize,
                    image: item.image
                })),
                totalAmount: getTotalPrice(),
                deliveryAddress: selectedAddress,
                paymentMethod,
                status: 'confirmed'
            };

            await orderAPI.placeOrder(orderData);

            showNotification('Order placed successfully!', 'success');
            
            // Cash on Delivery - clear cart and redirect to orders
            clearCart();
            navigate('/orders');
        } catch (error) {
            console.error(error);
            showNotification('Order failed', 'error');
        } finally {
            setPlacingOrder(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleAddAddress = async () => {
        try {
            console.log('Adding address with data:', formData);
            
            // Validate required fields
            const requiredFields = ['name', 'phone', 'pincode', 'city', 'state', 'area'];
            const missingFields = requiredFields.filter(field => !formData[field]);
            
            if (missingFields.length > 0) {
                console.log('Missing fields:', missingFields);
                showNotification('Please fill all required fields', 'error');
                return;
            }

            console.log('Calling addressAPI.addAddress...');
            const response = await addressAPI.addAddress(formData);
            console.log('Add address response:', response);
            
            showNotification('Address added successfully', 'success');
            setAddAddressDialogOpen(false);
            resetForm();
            fetchAddresses();
        } catch (error) {
            console.error('Error adding address:', error);
            
            // Handle authentication errors specifically
            if (error.response?.status === 401) {
                console.log('Authentication error, redirecting to login');
                showNotification('Please log in to continue', 'warning');
                navigate('/login');
                return;
            }
            
            showNotification('Error adding address', 'error');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            phone: '',
            pincode: '',
            city: '',
            state: '',
            area: '',
            flatName: '',
            landmark: '',
            isDefault: false
        });
    };

    if (loading) {
        return (
            <Container sx={{ textAlign: 'center', py: 4 }}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Loading checkout...</Typography>
            </Container>
        );
    }

    return (
        <>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Checkout
                </Typography>

                <Grid container spacing={4}>
                    {/* LEFT - Delivery Address */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 3, mb: 3 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Select Delivery Address</Typography>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    startIcon={<Add />}
                                    onClick={() => {
                                        resetForm();
                                        setAddAddressDialogOpen(true);
                                    }}
                                    sx={{ fontSize: '0.75rem', py: 0.5, px: 1 }}
                                >
                                    Add New Address
                                </Button>
                            </Box>

                            {(addresses?.length ?? 0) === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <Typography variant="h6" color="text.secondary" gutterBottom>
                                        No saved addresses found
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                        Add a delivery address to proceed
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<Add />}
                                        onClick={() => {
                                            resetForm();
                                            setAddAddressDialogOpen(true);
                                        }}
                                        sx={{ 
                                            backgroundColor: '#2E7D32',
                                            '&:hover': { backgroundColor: '#1B5E20' }
                                        }}
                                    >
                                        Add New Address
                                    </Button>
                                </Box>
                            ) : (
                                <>
                                    <RadioGroup
                                        value={selectedAddress}
                                        onChange={(e) => setSelectedAddress(e.target.value)}
                                    >
                                        {addresses.map((address) => (
                                        <Card key={address._id} sx={{ 
                                            mb: 2,
                                            position: 'relative',
                                            border: selectedAddress === address._id ? '2px solid #2E7D32' : '1px solid #e0e0e0',
                                            cursor: 'pointer',
                                            '&:hover': {
                                                borderColor: '#2E7D32'
                                            }
                                        }}>
                                            {address.isDefault && (
                                                <Chip
                                                    label="Default"
                                                    color="primary"
                                                    size="small"
                                                    sx={{
                                                        position: 'absolute',
                                                        top: 8,
                                                        right: 8,
                                                        zIndex: 1,
                                                        backgroundColor: '#2E7D32'
                                                    }}
                                                />
                                            )}
                                            <CardContent sx={{ p: 2 }}>
                                                <FormControlLabel
                                                    value={address._id}
                                                    control={<Radio />}
                                                    label={
                                                        <Box sx={{ ml: 1 }}>
                                                            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                                                                <Person sx={{ mr: 1, color: '#2E7D32', fontSize: 16, flexShrink: 0 }} />
                                                                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                                                                    {address.name}
                                                                </Typography>
                                                            </Box>
                                                            
                                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                                                <Phone sx={{ mr: 1, color: '#2E7D32', fontSize: 14 }} />
                                                                <Typography variant="body2" color="text.secondary">
                                                                    {address.phone}
                                                                </Typography>
                                                            </Box>
                                                            
                                                            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                                                                <LocationOn sx={{ mr: 1, color: '#2E7D32', fontSize: 14, mt: 0.5, flexShrink: 0 }} />
                                                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.3 }}>
                                                                    {address.flatName && `${address.flatName}, `}
                                                                    {address.area}, {address.city}
                                                                    {address.landmark && ` (Near ${address.landmark})`}
                                                                    <br />
                                                                    {address.state} - {address.pincode}
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                    }
                                                />
                                            </CardContent>
                                        </Card>
                                    ))}
                                    </RadioGroup>
                                </>
                            )}
                        </Paper>
                    </Grid>

                    {/* RIGHT - Payment & Summary */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 3, mb: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Payment Method</Typography>

                            <FormControl>
                                <RadioGroup
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                >
                                    <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" />
                                </RadioGroup>
                            </FormControl>

                            <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Online payments coming soon
                                </Typography>
                            </Box>
                        </Paper>

                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Order Summary</Typography>

                            {(items || []).map((item, i) => (
                                <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="body2">
                                        {item.name} x {item.quantity}
                                    </Typography>
                                    <Typography variant="body2">
                                        ₹{(item.price * item.quantity).toFixed(0)}
                                    </Typography>
                                </Box>
                            ))}

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography variant="body2">Shipping</Typography>
                                <Typography variant="body2">
                                    {getShippingCharges() === 0 ? 'Free' : `₹${getShippingCharges()}`}
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                <Typography variant="h6">Total</Typography>
                                <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                                    ₹{((getTotalPrice?.() ?? 0) + getShippingCharges()).toFixed(0)}
                                </Typography>
                            </Box>

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handlePlaceOrder}
                                disabled={!selectedAddress || !paymentMethod || placingOrder}
                                sx={{ 
                                    backgroundColor: '#2E7D32',
                                    '&:hover': { backgroundColor: '#1B5E20' }
                                }}
                            >
                                {placingOrder ? 'Placing Order...' : 'Place Order'}
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            {/* Add Address Dialog */}
            <Dialog open={addAddressDialogOpen} onClose={() => setAddAddressDialogOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>Add New Address</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Pincode"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="City"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="State"
                                name="state"
                                value={formData.state}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                label="Area/Street"
                                name="area"
                                value={formData.area}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Flat/Building Name"
                                name="flatName"
                                value={formData.flatName}
                                onChange={handleInputChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Landmark"
                                name="landmark"
                                value={formData.landmark}
                                onChange={handleInputChange}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAddAddressDialogOpen(false)}>
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleAddAddress}
                        variant="contained"
                        sx={{ 
                            backgroundColor: '#2E7D32',
                            '&:hover': { backgroundColor: '#1B5E20' }
                        }}
                    >
                        Add Address
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default Checkout;