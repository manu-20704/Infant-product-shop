import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    RadioGroup,
    FormControlLabel,
    Radio,
    Paper
} from '@mui/material';

const SizeSelectionDialog = ({ open, onClose, onSizeSelected, product }) => {
    const [selectedSize, setSelectedSize] = React.useState('');

    const handleSizeChange = (event) => {
        setSelectedSize(event.target.value);
    };

    const handleConfirm = () => {
        if (selectedSize) {
            onSizeSelected(selectedSize);
            handleClose();
        }
    };

    const handleClose = () => {
        setSelectedSize('');
        onClose();
    };

    const getSizeOptions = () => {
        if (!product.sizes || product.sizes.length === 0) {
            return [];
        }

        // Return sizes in a consistent order
        if (product.category?.toLowerCase() === 'diapers') {
            const diaperOrder = ['NB', 'S', 'M', 'L'];
            return diaperOrder.filter(size => product.sizes.includes(size));
        } else {
            const monthOrder = ['0-3 months', '3-6 months', '6-9 months', '9-12 months', '12-18 months', '18-24 months'];
            return monthOrder.filter(size => product.sizes.includes(size));
        }
    };

    const sizeOptions = getSizeOptions();

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                <Typography variant="h6" component="div">
                    Select Size for {product.name}
                </Typography>
            </DialogTitle>
            
            <DialogContent>
                <Box sx={{ py: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Please select a size before adding to cart:
                    </Typography>
                    
                    <RadioGroup
                        value={selectedSize}
                        onChange={handleSizeChange}
                        sx={{ mt: 2 }}
                    >
                        {sizeOptions.map((size) => (
                            <FormControlLabel
                                key={size}
                                value={size}
                                control={<Radio />}
                                label={
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Typography variant="body1">
                                            {size}
                                        </Typography>
                                    </Box>
                                }
                                sx={{ mb: 1 }}
                            />
                        ))}
                    </RadioGroup>

                    {sizeOptions.length === 0 && (
                        <Paper sx={{ p: 2, mt: 2, backgroundColor: '#f5f5f5' }}>
                            <Typography variant="body2" color="text.secondary">
                                No sizes available for this product.
                            </Typography>
                        </Paper>
                    )}
                </Box>
            </DialogContent>
            
            <DialogActions sx={{ p: 3 }}>
                <Button onClick={handleClose} color="inherit">
                    Cancel
                </Button>
                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    disabled={!selectedSize}
                    sx={{
                        backgroundColor: '#2E7D32',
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
            </DialogActions>
        </Dialog>
    );
};

export default SizeSelectionDialog;
