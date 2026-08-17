import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { NotificationProvider } from './context/NotificationContext';

// Components
import Navbar from './components/Navbar';
import Notification from './components/Notification';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import FAQ from './pages/FAQ';
import Terms from './pages/Terms';
import AboutUs from './pages/AboutUs';
import SavedAddresses from './pages/SavedAddresses';
import Checkout from './pages/Checkout';
import OrderDetails from './pages/OrderDetails';

// Create Material-UI theme
const theme = createTheme({
    palette: {
        primary: {
            main: '#2E7D32',
        },
        secondary: {
            main: '#66BB6A',
        },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <NotificationProvider>
                <AuthProvider>
                    <CartProvider>
                        <WishlistProvider>
                            <Router>
                                <Navbar />
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/products" element={<Products />} />
                                    <Route path="/product/:id" element={<ProductDetail />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/wishlist" element={<Wishlist />} />
                                    <Route path="/profile" element={<Profile />} />
                                    <Route path="/orders" element={<Orders />} />
                                    <Route path="/orders/:id" element={<OrderDetails />} />
                                    <Route path="/faq" element={<FAQ />} />
                                    <Route path="/terms" element={<Terms />} />
                                    <Route path="/about" element={<AboutUs />} />
                                    <Route path="/addresses" element={<SavedAddresses />} />
                                    <Route path="/checkout" element={<Checkout />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />
                                    <Route path="/order-success" element={<OrderSuccess />} />
                                </Routes>
                                <Notification />
                            </Router>
                        </WishlistProvider>
                    </CartProvider>
                </AuthProvider>
            </NotificationProvider>
        </ThemeProvider>
    );
}

export default App;
