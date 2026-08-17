import React from 'react';
import {
    Container,
    Typography,
    Box,
    Button,
    Paper,
    Card,
    CardContent
} from '@mui/material';
import {
    Phone,
    Email,
    ArrowBack,
    HeadsetMic
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

const CustomerCareNo = () => {
    const navigate = useNavigate();
    const { showNotification } = useNotification();

    const handleContactClick = () => {
        showNotification('Customer Care: +91 9876543210', 'info');
    };

    const handleBackClick = () => {
        navigate('/profile');
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Box sx={{ mb: 4 }}>
                    <HeadsetMic sx={{ fontSize: 48, color: '#2E7D32', mb: 2 }} />
                    <Typography variant="h4" gutterBottom>
                        Customer Care No
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        Our customer care team is available 24/7 to assist you with any questions or concerns.
                    </Typography>
                </Box>
                
                <Card sx={{ maxWidth: 400, mx: 'auto' }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Contact Information
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                            You can reach our customer care team through the following contact number:
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                            +91 9876543210
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                            Available 24 hours a day, 7 days a week
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button
                            variant="contained"
                            startIcon={<Phone />}
                            onClick={handleContactClick}
                            sx={{
                                backgroundColor: '#2E7D32',
                                '&:hover': {
                                    backgroundColor: '#1B5E20'
                                }
                            }}
                        >
                            Call Customer Care
                        </Button>
                    </CardActions>
                </Card>
                
                <Box sx={{ mt: 3 }}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={handleBackClick}
                        sx={{
                            borderColor: '#2E7D32',
                            color: '#2E7D32',
                            '&:hover': {
                                backgroundColor: 'rgba(46, 125, 50, 0.1)'
                            }
                        }}
                    >
                        Back to Profile
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default CustomerCareNo;
