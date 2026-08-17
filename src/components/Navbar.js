import React from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Badge,
    Box,
    Avatar,
    InputBase,
    Paper
} from '@mui/material';
import {
    ShoppingCart,
    Store,
    Favorite,
    Home,
    Search,
    Clear
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated, logout, user } = useAuth();
    const { getTotalItems, clearCartOnLogout } = useCart();
    const { getWishlistCount } = useWishlist();
    const [searchQuery, setSearchQuery] = React.useState('');

    // Check if we're on the home page
    const isHomePage = location.pathname === '/';

    const handleLogout = () => {
        clearCartOnLogout(); // Clear cart data
        logout();
        navigate('/');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        // If we're on products page, always navigate to clean products page
        if (location.pathname === '/products') {
            navigate('/products', { replace: true });
        }
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: '#2E7D32' }}>
            <Toolbar>
                {/* Logo and Brand - Left Side */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        cursor: 'pointer'
                    }}
                    onClick={() => navigate('/')}
                >
                    <Store sx={{ mr: 2, fontSize: 32 }} />
                    <Typography
                        variant="h5"
                        component="div"
                        sx={{
                            fontWeight: 'bold',
                            fontFamily: 'Arial, sans-serif'
                        }}
                    >
                        Infant Product Shop
                    </Typography>
                </Box>

                {/* All Other Elements - Right Side */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto' }}>
                    {/* Search Bar */}
                    <Paper
                        component="form"
                        onSubmit={handleSearch}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: 'rgba(255, 255, 255, 0.15)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            borderRadius: 2,
                            width: 250,
                            height: 40
                        }}
                    >
                        <InputBase
                            sx={{
                                ml: 1.5,
                                flex: 1,
                                color: 'white',
                                fontSize: '14px',
                                '&::placeholder': {
                                    color: 'rgba(255, 255, 255, 0.7)',
                                    fontSize: '14px'
                                }
                            }}
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <IconButton
                                onClick={handleClearSearch}
                                sx={{ p: 0.5, color: 'rgba(255, 255, 255, 0.7)', mr: 0.2 }}
                                size="small"
                            >
                                <Clear fontSize="small" />
                            </IconButton>
                        )}
                        <IconButton
                            type="submit"
                            sx={{ p: 0.5, color: 'white', mr: 0.5 }}
                            size="small"
                        >
                            <Search fontSize="small" />
                        </IconButton>
                    </Paper>

                    {/* Home Button - Only show when not on home page */}
                    {!isHomePage && (
                        <Button
                            color="inherit"
                            onClick={() => navigate('/')}
                            sx={{ textTransform: 'none', fontSize: '16px' }}
                            startIcon={<Home />}
                        >
                            Home
                        </Button>
                    )}

                    {/* Authenticated User Navigation */}
                    {isAuthenticated ? (
                        <>
                            {/* Wishlist Button */}
                            <IconButton
                                color="inherit"
                                onClick={() => navigate('/wishlist')}
                                sx={{ color: 'white' }}
                            >
                                <Badge badgeContent={getWishlistCount()} color="error">
                                    <Favorite />
                                </Badge>
                            </IconButton>

                            {/* Cart Button */}
                            <IconButton
                                color="inherit"
                                onClick={() => navigate('/cart')}
                                sx={{ color: 'white' }}
                            >
                                <Badge badgeContent={getTotalItems()} color="error">
                                    <ShoppingCart />
                                </Badge>
                            </IconButton>

                            {/* Profile Avatar */}
                            <IconButton
                                color="inherit"
                                onClick={() => navigate('/profile')}
                                sx={{ color: 'white' }}
                            >
                                <Avatar
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                        fontSize: '14px'
                                    }}
                                >
                                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                </Avatar>
                            </IconButton>
                        </>
                    ) : (
                        <>
                            {/* Login/Register Buttons */}
                            <Button
                                color="inherit"
                                onClick={() => navigate('/login')}
                                sx={{ color: 'white' }}
                            >
                                Login
                            </Button>
                            <Button
                                color="inherit"
                                onClick={() => navigate('/register')}
                                sx={{ color: 'white' }}
                            >
                                Register
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
