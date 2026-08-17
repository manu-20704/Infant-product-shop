import React, { useState, useMemo, useEffect } from 'react';
import {
    Container,
    Typography,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Slider
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const Products = () => {
    const { products } = useCart();
    const [searchParams] = useSearchParams();
    const [category, setCategory] = useState('');
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('price-asc');
    
    // Read search query from URL parameters
    useEffect(() => {
        const searchFromUrl = searchParams.get('search');
        if (searchFromUrl) {
            setSearchTerm(searchFromUrl);
        } else {
            setSearchTerm('');
        }
    }, [searchParams]);

    // Get unique categories
    const categories = useMemo(() => {
        const cats = [...new Set(products.map(product => product.category))];
        return cats;
    }, [products]);

    // Filter and sort products based on filters and sort option
    const filteredProducts = useMemo(() => {
        let filtered = products.filter(product => {
            const matchesCategory = !category || product.category === category;
            const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
            const matchesSearch = !searchTerm || 
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase());
            
            return matchesCategory && matchesPrice && matchesSearch;
        });

        // Sort products
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                default:
                    return a.price - b.price;
            }
        });

        return filtered;
    }, [products, category, priceRange, searchTerm, sortBy]);

    const handlePriceChange = (event, newValue) => {
        setPriceRange(newValue);
    };

    const handleCategoryChange = (event) => {
        const newCategory = event.target.value;
        console.log('Category changed to:', newCategory);
        setCategory(newCategory);
    };

    const handleSortChange = (event) => {
        setSortBy(event.target.value);
    };

    
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
                {searchTerm ? `Search Results for "${searchTerm}"` : 'All Products'}
            </Typography>

            {/* Filters Section */}
            <Box sx={{ mb: 4, p: 3, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
                <Grid container spacing={3}>
                    {/* Sort Option */}
                    <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                            <InputLabel>Sort By</InputLabel>
                            <Select
                                value={sortBy}
                                onChange={handleSortChange}
                                label="Sort By"
                            >
                                <MenuItem value="price-asc">Price (Low to High)</MenuItem>
                                <MenuItem value="price-desc">Price (High to Low)</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* Category Filter */}
                    <Grid item xs={12} md={4}>
                        <Box>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={category}
                                    onChange={handleCategoryChange}
                                    label="Category"
                                    sx={{ 
                                        '& .MuiSelect-select': {
                                            minWidth: '200px'
                                        }
                                    }}
                                >
                                    <MenuItem value="">All Categories</MenuItem>
                                    {categories.map((cat) => (
                                        <MenuItem key={cat} value={cat} sx={{ minWidth: '200px' }}>
                                            {cat}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Box>
                    </Grid>

                    {/* Price Range */}
                    <Grid item xs={12} md={4}>
                        <Box>
                            <Typography gutterBottom>
                                Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                            </Typography>
                            <Slider
                                value={priceRange}
                                onChange={handlePriceChange}
                                valueLabelDisplay="auto"
                                min={0}
                                max={5000}
                                step={100}
                                sx={{ color: '#2E7D32' }}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Box>

            {/* Results Count */}
            <Typography variant="body1" sx={{ mb: 3 }}>
                Showing {filteredProducts.length} of {products.length} products
            </Typography>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
                <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: '1100px', margin: '0 auto' }}>
                    {filteredProducts.map((product) => (
                        product && product._id ? (
                            <Grid item key={product._id}>
                                <ProductCard product={product} />
                            </Grid>
                        ) : null
                    ))}
                </Grid>
            ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        No products found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Try adjusting your filters or search terms
                    </Typography>
                </Box>
            )}
        </Container>
    );
};

export default Products;
