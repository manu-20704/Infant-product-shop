import React from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    IconButton,
    Button,
    Paper,
    CircularProgress
} from '@mui/material';
import {
    Delete,
    ShoppingCart,
    Favorite
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
    const navigate = useNavigate();
    const { items, loading, removeFromWishlist, clearWishlist } = useWishlist();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();

    // Redirect to login if not authenticated
    React.useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom>
                        Please Login to View Your Wishlist
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        You need to be logged in to view and manage your wishlist.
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

    const handleRemoveFromWishlist = async (productId) => {
        try {
            await removeFromWishlist(productId);
        } catch (error) {
            console.error('Error removing from wishlist:', error);
        }
    };

    const handleClearWishlist = async () => {
        if (window.confirm('Are you sure you want to clear your wishlist?')) {
            try {
                await clearWishlist();
            } catch (error) {
                console.error('Error clearing wishlist:', error);
            }
        }
    };

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                    <CircularProgress size={60} />
                </Box>
            </Container>
        );
    }

    if (items.length === 0) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Favorite sx={{ fontSize: 80, color: '#e91e63', mb: 3 }} />
                    <Typography variant="h5" gutterBottom>
                        Your wishlist is empty
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        Start adding products you love to your wishlist!
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/products')}
                        sx={{
                            backgroundColor: '#2E7D32',
                            '&:hover': {
                                backgroundColor: '#1B5E20'
                            }
                        }}
                    >
                        Browse Products
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                    My Wishlist
                </Typography>
                
                <Button
                    variant="outlined"
                    color="error"
                    onClick={handleClearWishlist}
                    startIcon={<Delete />}
                >
                    Clear Wishlist
                </Button>
            </Box>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                You have {items.length} {items.length === 1 ? 'item' : 'items'} in your wishlist
            </Typography>

            <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: '1100px', margin: '0 auto' }}>
                {items.filter((wishlistItem, index) => {
                    // Handle both populated and non-populated wishlist items
                    const product = wishlistItem.product || wishlistItem;
                    
                    if (!product || !product._id) {
                        console.log(`Item ${index} missing product data, skipping`);
                        return false;
                    }
                    return true;
                }).map((wishlistItem, index) => {
                    // Handle both populated and non-populated wishlist items
                    const product = wishlistItem.product || wishlistItem;
                    
                    return (
                        <Grid item key={product._id || index}>
                            <ProductCard product={product} />
                        </Grid>
                    );
                })}
            </Grid>

            <Box sx={{ textAlign: 'center', mt: 6 }}>
                <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/products')}
                    sx={{
                        backgroundColor: '#2E7D32',
                        '&:hover': {
                            backgroundColor: '#1B5E20'
                        }
                    }}
                >
                    Continue Shopping
                </Button>
            </Box>
        </Container>
    );
};

export default Wishlist;