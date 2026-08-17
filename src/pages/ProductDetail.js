import React, { useState, useEffect } from 'react';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Grid,
    Breadcrumbs,
    Link,
    CircularProgress,
    IconButton
} from '@mui/material';
import {
    ShoppingCart,
    ArrowBack,
    Home,
    Add,
    Remove
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SizeSelectionDialog from '../components/SizeSelectionDialog';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, updateQuantity, removeFromCart, getTotalQuantityForProduct, items } = useCart();
    const { isAuthenticated } = useAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sizeDialogOpen, setSizeDialogOpen] = useState(false);
    const [selectedSize, setSelectedSize] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const data = await productAPI.getById(id);
                setProduct(data);
                setError(null);
            } catch (error) {
                setError('Failed to load product. Please try again.');
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        if (!product) {
            return;
        }

        // Check if product requires size selection
        const needsSizeSelection = product.category && 
            ['clothing', 'clothes', 'diapers', 'diaper', 'feeding', 'feed'].includes(product.category.toLowerCase());

        if (needsSizeSelection && product.sizes && product.sizes.length > 0) {
            setSizeDialogOpen(true);
        } else {
            addToCart(product);
        }
    };

    const handleSizeSelect = (size) => {
        setSelectedSize(size);
        setSizeDialogOpen(false);
        const productWithSize = {
            ...product,
            selectedSize: size
        };
        addToCart(productWithSize);
    };

    const handleIncreaseQuantity = () => {
        // For sized products, always show size selection
        const needsSizeSelection = product.category && 
            ['clothing', 'clothes', 'diapers', 'diaper', 'feeding', 'feed'].includes(product.category.toLowerCase());

        if (needsSizeSelection) {
            // Always show size selection dialog for sized products
            setSizeDialogOpen(true);
        } else {
            updateQuantity(product._id, getTotalQuantityForProduct(product._id) + 1, null);
        }
    };

    const handleDecreaseQuantity = () => {
        // For sized products, we need to find the item with a size
        const needsSizeSelection = product.category && 
            ['clothing', 'clothes', 'diapers', 'diaper', 'feeding', 'feed'].includes(product.category.toLowerCase());

        if (needsSizeSelection) {
            // Use cart context items instead of localStorage
            const cartItems = items;
            const productItems = cartItems.filter(item => item._id === product._id);
            
            if (productItems.length > 0) {
                // Find the item with smallest quantity
                const smallestQuantityItem = productItems.reduce((min, item) => 
                    item.quantity < min.quantity ? item : min, productItems[0]);
                
                if (smallestQuantityItem.quantity > 1) {
                    updateQuantity(product._id, smallestQuantityItem.quantity - 1, smallestQuantityItem.selectedSize);
                } else {
                    removeFromCart(product._id, smallestQuantityItem.selectedSize);
                }
            }
        } else {
            const currentQuantity = getTotalQuantityForProduct(product._id);
            if (currentQuantity > 1) {
                updateQuantity(product._id, currentQuantity - 1, null);
            } else {
                removeFromCart(product._id, null);
            }
        }
    };

    const totalQuantity = product ? getTotalQuantityForProduct(product._id) : 0;
    const isInCart = totalQuantity > 0;

    const handleGoBack = () => {
        navigate(-1);
    };

    if (loading) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                    <CircularProgress size={60} />
                </Box>
            </Container>
        );
    }

    if (error || !product) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Paper sx={{ p: 6, textAlign: 'center' }}>
                    <Typography variant="h6" color="error" gutterBottom>
                        {error || 'Product not found'}
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={handleGoBack}
                        startIcon={<ArrowBack />}
                        sx={{
                            backgroundColor: '#2E7D32',
                            '&:hover': {
                                backgroundColor: '#1B5E20'
                            }
                        }}
                    >
                        Go Back
                    </Button>
                </Paper>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ mb: 4 }}>
                <Link
                    component="button"
                    variant="body1"
                    onClick={() => navigate('/')}
                    sx={{ display: 'flex', alignItems: 'center' }}
                >
                    <Home sx={{ mr: 0.5 }} fontSize="inherit" />
                    Home
                </Link>
                <Link
                    component="button"
                    variant="body1"
                    onClick={() => navigate('/products')}
                >
                    Products
                </Link>
                <Typography color="text.primary">{product.name}</Typography>
            </Breadcrumbs>

            <Paper sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start', flexDirection: { xs: 'column', sm: 'row' } }}>
                    {/* Product Image */}
                    <Box sx={{ flex: { xs: '1', sm: '0 0 45%' } }}>
                        <Box
                            component="img"
                            src={product.image}
                            alt={product.name}
                            sx={{
                                width: '100%',
                                height: 'auto',
                                maxHeight: 500,
                                objectFit: 'cover',
                                borderRadius: 2,
                                backgroundColor: '#f5f5f5'
                            }}
                        />
                    </Box>

                    {/* Product Details */}
                    <Box sx={{ flex: { xs: '1', sm: '0 0 45%' } }}>
                        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                            {product.name}
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                            <Typography
                                variant="body2"
                                sx={{
                                    backgroundColor: '#e8f5e8',
                                    color: '#2E7D32',
                                    padding: '4px 12px',
                                    borderRadius: '16px',
                                    display: 'inline-block',
                                    fontWeight: 'medium'
                                }}
                            >
                                {product.category}
                            </Typography>
                        </Box>

                        <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold', mb: 3 }}>
                            ₹{product.price.toFixed(0)}
                        </Typography>

                        <Typography variant="body1" paragraph sx={{ lineHeight: 1.6, mb: 4 }}>
                            {product.description}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                            {isInCart ? (
                                <Box sx={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: 1, 
                                    flexGrow: 1,
                                    border: '2px solid #2E7D32',
                                    borderRadius: 1,
                                    px: 2,
                                    py: 1
                                }}>
                                    <IconButton
                                        onClick={handleDecreaseQuantity}
                                        size="small"
                                        sx={{ 
                                            color: 'error.main',
                                            '&:hover': {
                                                backgroundColor: 'rgba(211, 47, 47, 0.1)'
                                            }
                                        }}
                                    >
                                        <Remove />
                                    </IconButton>
                                    <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                                        {totalQuantity}
                                    </Typography>
                                    <IconButton
                                        onClick={handleIncreaseQuantity}
                                        size="small"
                                        sx={{ 
                                            color: 'success.main',
                                            '&:hover': {
                                                backgroundColor: 'rgba(76, 175, 80, 0.1)'
                                            }
                                        }}
                                    >
                                        <Add />
                                    </IconButton>
                                </Box>
                            ) : (
                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<ShoppingCart />}
                                    onClick={handleAddToCart}
                                    sx={{
                                        backgroundColor: '#2E7D32',
                                        '&:hover': {
                                            backgroundColor: '#1B5E20'
                                        },
                                        flexGrow: 1,
                                        py: 1.5
                                    }}
                                >
                                    Add to Cart
                                </Button>
                            )}

                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<ArrowBack />}
                                onClick={handleGoBack}
                                sx={{
                                    borderColor: '#2E7D32',
                                    color: '#2E7D32',
                                    '&:hover': {
                                        borderColor: '#1B5E20',
                                        backgroundColor: 'rgba(46, 125, 50, 0.04)'
                                    },
                                    py: 1.5
                                }}
                            >
                                Back
                            </Button>
                        </Box>

                        {/* Additional Information */}
                        <Box sx={{ p: 3, backgroundColor: '#f9f9f9', borderRadius: 2 }}>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Product Information
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        Category
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                        {product.category}
                                    </Typography>
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        Price
                                    </Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                        ₹{product.price.toFixed(0)}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Paper>

            {/* Size Selection Dialog */}
            {product && (
                <SizeSelectionDialog
                    open={sizeDialogOpen}
                    onClose={() => setSizeDialogOpen(false)}
                    onSizeSelected={handleSizeSelect}
                    product={product}
                />
            )}
        </Container>
    );
};

export default ProductDetail;
