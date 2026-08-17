import React from 'react';
import {
    Container,
    Paper,
    Typography,
    Button,
    Box
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
    CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

const OrderSuccess = () => {
    const navigate = useNavigate();

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Paper sx={{ p: 6, textAlign: 'center' }}>
                <CheckCircleIcon
                    sx={{
                        fontSize: 80,
                        color: '#4CAF50',
                        mb: 3
                    }}
                />

                <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Order Placed Successfully!
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Thank you for your order. We've received your purchase and will process it shortly.
                    You will receive a confirmation email with your order details.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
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
                        Continue Shopping
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() => navigate('/')}
                        sx={{
                            borderColor: '#2E7D32',
                            color: '#2E7D32'
                        }}
                    >
                        Back to Home
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default OrderSuccess;
