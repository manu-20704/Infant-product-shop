import React from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Button,
    Paper
} from '@mui/material';
import {
    ShoppingBasket,
    Star,
    LocalShipping,
    Security
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const Home = () => {
    const navigate = useNavigate();
    const { products } = useCart();

    // Get featured products (first 4 products)
    const featuredProducts = products.slice(0, 4);

    return (
        <Box>
            {/* Hero Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #2E7D32 0%, #66BB6A 100%)',
                    color: 'white',
                    py: 10,
                    textAlign: 'center',
                    mb: 6
                }}
            >
                <Container maxWidth="md">
                    <Typography
                        variant="h2"
                        component="h1"
                        gutterBottom
                        sx={{
                            fontWeight: 'bold',
                            mb: 3
                        }}
                    >
                        Welcome to Infant Product Shop
                    </Typography>
                    
                    <Typography
                        variant="h5"
                        paragraph
                        sx={{ mb: 4, opacity: 0.9 }}
                    >
                        Everything your baby needs, all in one place. Quality products for your little ones.
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<ShoppingBasket />}
                            onClick={() => navigate('/products')}
                            sx={{
                                backgroundColor: 'white',
                                color: '#2E7D32',
                                px: 4,
                                py: 1.5,
                                '&:hover': {
                                    backgroundColor: '#f5f5f5'
                                }
                            }}
                        >
                            Shop Now
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Features Section */}
            <Container maxWidth="lg" sx={{ mb: 6 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            sx={{
                                p: 3,
                                textAlign: 'center',
                                height: '200px',
                                width: '250px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <Star sx={{ fontSize: 48, color: '#2E7D32', mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                                Quality Products
                            </Typography>
                            <Typography color="text.secondary">
                                Safe and high-quality products for your baby.
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            sx={{
                                p: 3,
                                textAlign: 'center',
                                height: '200px',
                                width: '250px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <LocalShipping sx={{ fontSize: 48, color: '#2E7D32', mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                                Free Shipping
                            </Typography>
                            <Typography color="text.secondary">
                                Free delivery on orders above ₹499 available.
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            sx={{
                                p: 3,
                                textAlign: 'center',
                                height: '200px',
                                width: '250px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <Security sx={{ fontSize: 48, color: '#2E7D32', mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                                Ease of Use
                            </Typography>
                            <Typography color="text.secondary">
                                Simple and easy-to-use shopping experience.
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Paper
                            sx={{
                                p: 3,
                                textAlign: 'center',
                                height: '200px',
                                width: '250px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <ShoppingBasket sx={{ fontSize: 48, color: '#2E7D32', mb: 2 }} />
                            <Typography variant="h6" gutterBottom>
                                Easy Cancellation
                            </Typography>
                            <Typography color="text.secondary">
                                Easy order cancellation within 24 hours.
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            {/* Featured Products Section */}
            <Container maxWidth="lg" sx={{ mb: 6 }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Featured Products
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Check out our most popular baby products
                    </Typography>
                </Box>

                <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: '1100px', margin: '0 auto' }}>
                    {featuredProducts.map((product) => (
                        product && product._id ? (
                            <Grid item key={product._id}>
                                <ProductCard product={product} />
                            </Grid>
                        ) : null
                    ))}
                </Grid>

                <Box sx={{ textAlign: 'center', mt: 4 }}>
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
                        View All Products
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Home;
