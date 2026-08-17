import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Grid,
    Card,
    CardContent,
    IconButton,
    Chip,
    Divider,
    Alert,
    CircularProgress
} from '@mui/material';
import {
    ArrowBack,
    Add,
    Edit,
    Delete,
    LocationOn,
    Phone,
    Person,
    Star,
    StarBorder
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { addressAPI } from '../utils/addressAPI';
import AddressForm from '../components/AddressForm';

const SavedAddresses = () => {
    const navigate = useNavigate();
    const { showNotification } = useNotification();
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addDialogOpen, setAddDialogOpen] = useState(false);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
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

    useEffect(() => {
        fetchAddresses();
    }, []);

    const fetchAddresses = async () => {
        try {
            setLoading(true);
            const data = await addressAPI.getAddresses();
            setAddresses(data);
        } catch (error) {
            console.error('Error fetching addresses:', error);
            showNotification('Error fetching addresses', 'error');
        } finally {
            setLoading(false);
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
            // Validate required fields
            const requiredFields = ['name', 'phone', 'pincode', 'city', 'state', 'area'];
            const missingFields = requiredFields.filter(field => !formData[field]);
            
            if (missingFields.length > 0) {
                showNotification('Please fill all required fields', 'error');
                return;
            }

            await addressAPI.addAddress(formData);
            showNotification('Address added successfully', 'success');
            setAddDialogOpen(false);
            resetForm();
            fetchAddresses();
        } catch (error) {
            console.error('Error adding address:', error);
            showNotification('Error adding address', 'error');
        }
    };

    const handleUpdateAddress = async () => {
        try {
            // Validate required fields
            const requiredFields = ['name', 'phone', 'pincode', 'city', 'state', 'area'];
            const missingFields = requiredFields.filter(field => !formData[field]);
            
            if (missingFields.length > 0) {
                showNotification('Please fill all required fields', 'error');
                return;
            }

            await addressAPI.updateAddress(editingAddress._id, formData);
            showNotification('Address updated successfully', 'success');
            setEditDialogOpen(false);
            resetForm();
            fetchAddresses();
        } catch (error) {
            console.error('Error updating address:', error);
            showNotification('Error updating address', 'error');
        }
    };

    const handleDeleteAddress = async (addressId) => {
        if (window.confirm('Are you sure you want to delete this address?')) {
            try {
                await addressAPI.deleteAddress(addressId);
                showNotification('Address deleted successfully', 'success');
                fetchAddresses();
            } catch (error) {
                console.error('Error deleting address:', error);
                showNotification('Error deleting address', 'error');
            }
        }
    };

    const handleSetDefault = async (addressId) => {
        try {
            await addressAPI.setDefaultAddress(addressId);
            showNotification('Default address updated', 'success');
            fetchAddresses();
        } catch (error) {
            console.error('Error setting default address:', error);
            showNotification('Error setting default address', 'error');
        }
    };

    const handleEditAddress = (address) => {
        setEditingAddress(address);
        setFormData({
            name: address.name,
            phone: address.phone,
            pincode: address.pincode,
            city: address.city,
            state: address.state,
            area: address.area,
            flatName: address.flatName || '',
            landmark: address.landmark || '',
            isDefault: address.isDefault
        });
        setEditDialogOpen(true);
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
        setEditingAddress(null);
    };

    
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate('/profile')}
                    sx={{ 
                        borderColor: '#2E7D32',
                        color: '#2E7D32',
                        '&:hover': {
                            borderColor: '#1B5E20',
                            backgroundColor: 'rgba(46, 125, 50, 0.04)'
                        }
                    }}
                >
                    Back to Profile
                </Button>
                
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => {
                        resetForm();
                        setAddDialogOpen(true);
                    }}
                    sx={{ 
                        backgroundColor: '#2E7D32',
                        '&:hover': { backgroundColor: '#1B5E20' }
                    }}
                >
                    Add New Address
                </Button>
            </Box>

            <Typography variant="h3" component="h1" gutterBottom sx={{ 
                fontWeight: 'bold', 
                color: '#2E7D32',
                mb: 4,
                textAlign: 'center'
            }}>
                Saved Addresses
            </Typography>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                </Box>
            ) : addresses.length === 0 ? (
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        No saved addresses yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Add your first address to get started
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => {
                            resetForm();
                            setAddDialogOpen(true);
                        }}
                        sx={{ 
                            backgroundColor: '#2E7D32',
                            '&:hover': { backgroundColor: '#1B5E20' }
                        }}
                    >
                        Add Your First Address
                    </Button>
                </Paper>
            ) : (
                <Grid container spacing={3}>
                    {addresses.map((address) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={address._id}>
                            <Card sx={{ 
                                position: 'relative', 
                                height: '320px', 
                                width: '260px',
                                display: 'flex', 
                                flexDirection: 'column',
                                transition: 'transform 0.2s ease-in-out',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                                }
                            }}>
                                {address.isDefault && (
                                    <Chip
                                        label="Default"
                                        color="primary"
                                        size="small"
                                        sx={{
                                            position: 'absolute',
                                            top: 16,
                                            right: 16,
                                            zIndex: 1,
                                            backgroundColor: '#2E7D32'
                                        }}
                                    />
                                )}
                                <CardContent sx={{ flexGrow: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                                        <Person sx={{ mr: 1, color: '#2E7D32', fontSize: 20, flexShrink: 0 }} />
                                        <Typography variant="h6" sx={{ 
                                            fontWeight: 'bold',
                                            height: '48px',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical'
                                        }}>
                                            {address.name}
                                        </Typography>
                                    </Box>
                                    
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Phone sx={{ mr: 1, color: '#2E7D32', fontSize: 16 }} />
                                        <Typography variant="body2" color="text.secondary">
                                            {address.phone}
                                        </Typography>
                                    </Box>
                                    
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2, flex: 1 }}>
                                        <LocationOn sx={{ mr: 1, color: '#2E7D32', fontSize: 16, mt: 0.5, flexShrink: 0 }} />
                                        <Typography variant="body2" color="text.secondary" sx={{ 
                                            lineHeight: 1.4,
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 4,
                                            WebkitBoxOrient: 'vertical'
                                        }}>
                                            {address.flatName && `${address.flatName}, `}
                                            {address.area}, {address.city}
                                            {address.landmark && ` (Near ${address.landmark})`}
                                            <br />
                                            {address.state} - {address.pincode}
                                        </Typography>
                                    </Box>
                                    
                                    <Divider sx={{ my: 2 }} />
                                    
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box>
                                            <IconButton
                                                size="small"
                                                onClick={() => handleEditAddress(address)}
                                                sx={{ color: '#2E7D32', mr: 1 }}
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={() => handleDeleteAddress(address._id)}
                                                sx={{ color: '#d32f2f' }}
                                            >
                                                <Delete />
                                            </IconButton>
                                        </Box>
                                        
                                        {!address.isDefault && (
                                            <Button
                                                size="small"
                                                startIcon={<StarBorder />}
                                                onClick={() => handleSetDefault(address._id)}
                                                sx={{ 
                                                    color: '#2E7D32',
                                                    '&:hover': { backgroundColor: 'rgba(46, 125, 50, 0.04)' }
                                                }}
                                            >
                                                Set as Default
                                            </Button>
                                        )}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Add Address Dialog */}
            <AddressForm
                title="Add New Address"
                onSubmit={handleAddAddress}
                onCancel={() => {
                    setAddDialogOpen(false);
                    resetForm();
                }}
                open={addDialogOpen}
                formData={formData}
                onInputChange={handleInputChange}
            />

            {/* Edit Address Dialog */}
            <AddressForm
                title="Edit Address"
                onSubmit={handleUpdateAddress}
                onCancel={() => {
                    setEditDialogOpen(false);
                    resetForm();
                }}
                open={editDialogOpen}
                formData={formData}
                onInputChange={handleInputChange}
            />
        </Container>
    );
};

export default SavedAddresses;
