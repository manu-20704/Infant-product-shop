import React from 'react';
import {
    Card,
    CardContent,
    CardActions,
    CardMedia,
    Typography,
    IconButton,
    Button,
    Box,
    Rating
} from '@mui/material';
import {
    Add,
    Remove,
    Favorite,
    FavoriteBorder,
    ShoppingCart,
    Visibility
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import SizeSelectionDialog from './SizeSelectionDialog';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart, updateQuantity, getItemQuantity, removeFromCart, getTotalQuantityForProduct } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { isAuthenticated } = useAuth();
    const { showNotification } = useNotification();
    const { items } = useCart();
    const [sizeDialogOpen, setSizeDialogOpen] = React.useState(false);

    // Add null checks for product
    if (!product || !product._id) {
        return null; // Don't render if product is null or missing _id
    }

    const totalQuantity = getTotalQuantityForProduct(product._id);
    const isInCart = totalQuantity > 0;

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            showNotification('Please login to add item to cart', 'warning');
            return;
        }

        // Check if product requires size selection (clothes, diapers, and feeding)
        const needsSizeSelection = product.category && 
            ['clothing', 'clothes', 'diapers', 'diaper', 'feeding', 'feed'].includes(product.category.toLowerCase());

        if (needsSizeSelection && product.sizes && product.sizes.length > 0) {
            setSizeDialogOpen(true);
        } else {
            addToCart(product);
        }
    };

    const handleIncreaseQuantity = () => {
        if (!isAuthenticated) {
            showNotification('Please login to update cart quantity', 'warning');
            return;
        }
        
        // For products with sizes, show size selection dialog
        const needsSizeSelection = product.category && 
            ['clothing', 'clothes', 'diapers', 'diaper', 'feeding', 'feed'].includes(product.category.toLowerCase());
        
        if (needsSizeSelection && product.sizes && product.sizes.length > 0) {
            setSizeDialogOpen(true);
        } else {
            // For products without sizes, find the item in cart and update quantity
            const cartItem = items.find(item => item._id === product._id && (!item.selectedSize || item.selectedSize === null));
            if (cartItem) {
                updateQuantity(product._id, cartItem.quantity + 1, null);
            } else {
                // Add to cart if not found
                addToCart({ ...product, selectedSize: null });
            }
        }
    };

    const handleDecreaseQuantity = () => {
        if (!isAuthenticated) {
            showNotification('Please login to update cart quantity', 'warning');
            return;
        }
        
        const totalQuantity = getTotalQuantityForProduct(product._id);
        
        if (totalQuantity > 1) {
            // Find the item with smallest quantity to reduce
            const productItems = items.filter(item => item._id === product._id);
            const smallestQuantityItem = productItems.reduce((min, item) => 
                item.quantity < min.quantity ? item : min, productItems[0]
            );
            
            if (smallestQuantityItem.quantity > 1) {
                updateQuantity(product._id, smallestQuantityItem.quantity - 1, smallestQuantityItem.selectedSize);
            } else {
                // Remove the size variant with quantity 1
                removeFromCart(product._id, smallestQuantityItem.selectedSize);
                showNotification('Item removed from cart', 'info');
            }
        } else {
            // Remove the only item from cart
            const productItems = items.filter(item => item._id === product._id);
            if (productItems.length > 0) {
                removeFromCart(product._id, productItems[0].selectedSize || null);
                showNotification('Item removed from cart', 'info');
            }
        }
    };

    const handleViewDetails = () => {
        navigate(`/product/${product._id}`);
    };

    const handleWishlistToggle = () => {
        if (!isAuthenticated) {
            showNotification('Please login to add items to wishlist', 'warning');
            return;
        }

        if (isInWishlist(product._id)) {
            removeFromWishlist(product._id);
            showNotification('Item removed from wishlist', 'info');
        } else {
            addToWishlist(product);
            showNotification('Item added to wishlist', 'success');
        }
    };

    const handleSizeSelected = (selectedSize) => {
        // Add product with selected size to cart
        const productWithSize = {
            ...product,
            selectedSize: selectedSize
        };
        addToCart(productWithSize);
        showNotification(`${product.name} (${selectedSize}) added to cart`, 'success');
    };

    return (
        <>
            <Card sx={{ 
                height: '450px',
                width: '260px',
                display: 'flex', 
                flexDirection: 'column', 
                transition: 'transform 0.2s ease-in-out', 
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                }
            }}>
                <CardMedia
                    component="img"
                    height="180"
                    image={product.image}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography gutterBottom variant="h6" component="div" sx={{ 
                        fontWeight: 'bold',
                        height: '48px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical'
                    }}>
                        {product.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {product.category}
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ mt: 'auto' }}>
                        ₹{product.price ? product.price.toFixed(0) : '0'}
                    </Typography>
                </CardContent>
                <CardActions>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                            onClick={handleViewDetails}
                            size="small"
                            sx={{ 
                                color: 'primary.main',
                                '&:hover': {
                                    backgroundColor: 'rgba(46, 125, 50, 0.1)'
                                }
                            }}
                        >
                            <Visibility />
                        </IconButton>
                        <IconButton
                            onClick={handleWishlistToggle}
                            size="small"
                            sx={{ 
                                color: isInWishlist(product._id) ? 'error.main' : 'action.disabled',
                                '&:hover': {
                                    backgroundColor: 'rgba(244, 67, 54, 0.1)'
                                }
                            }}
                        >
                            {isInWishlist(product._id) ? <Favorite /> : <FavoriteBorder />}
                        </IconButton>
                        {isInCart ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
                                <Typography variant="body1" sx={{ minWidth: 30, textAlign: 'center' }}>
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
                                startIcon={<ShoppingCart />}
                                onClick={handleAddToCart}
                                sx={{
                                    backgroundColor: '#2E7D32',
                                    color: 'white',
                                    '&:hover': {
                                        backgroundColor: '#1B5E20'
                                    },
                                    '&:disabled': {
                                        backgroundColor: '#ccc'
                                    }
                                }}
                            >
                                Add to Cart
                            </Button>
                        )}
                    </Box>
                </CardActions>
            </Card>

            <SizeSelectionDialog
                open={sizeDialogOpen}
                onClose={() => setSizeDialogOpen(false)}
                onSizeSelected={handleSizeSelected}
                product={product}
            />
        </>
    );
};

export default ProductCard;
