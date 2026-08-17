import React from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    Avatar,
    Grid,
    Card,
    CardContent,
    Divider
} from '@mui/material';
import {
    ArrowBack,
    Person,
    School,
    Business,
    Code,
    Email,
    Phone,
    LocationOn,
    Star
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
    const navigate = useNavigate();

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate('/profile')}
                    sx={{ 
                        borderColor: '#2E7D32',
                        color: '#2E7D32',
                        '&:hover': {
                            borderColor: '#1B5E20',
                            backgroundColor: 'rgba(46, 125, 50, 0.04)'
                        }
                    }}
                >
                    Back to Profile
                </Button>
            </Box>

            <Typography variant="h3" component="h1" gutterBottom sx={{ 
                fontWeight: 'bold', 
                color: '#2E7D32',
                mb: 4,
                textAlign: 'center'
            }}>
                About Us
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, textAlign: 'center', color: 'text.secondary' }}>
                Learn more about Infant Product Shop and the team behind it
            </Typography>

            {/* Company Overview */}
            <Paper sx={{ p: 4, mb: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                    Our Mission
                </Typography>
                <Typography variant="body1" paragraph sx={{ lineHeight: 1.6, mb: 3 }}>
                    Infant Product Shop is dedicated to providing high-quality, safe, and affordable baby products for parents and caregivers. We understand the importance of giving your little ones the best start in life, and we're committed to making that journey easier and more enjoyable.
                </Typography>
                <Typography variant="body1" paragraph sx={{ lineHeight: 1.6 }}>
                    Our carefully curated selection of products includes everything from essential daily items to special treats for your baby, all sourced from trusted manufacturers and tested for safety and quality.
                </Typography>
            </Paper>

            {/* Developer Information */}
            <Paper sx={{ p: 4, mb: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                    Developer Information
                </Typography>
                
                <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 3, md: 0 } }}>
                            <Avatar
                                sx={{
                                    width: 120,
                                    height: 120,
                                    bgcolor: '#2E7D32',
                                    fontSize: '3rem',
                                    fontWeight: 'bold'
                                }}
                            >
                                MV
                            </Avatar>
                        </Box>
                    </Grid>
                    
                    <Grid item xs={12} md={8}>
                        <Box>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                                Manushree V
                            </Typography>
                            
                            <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
                                <strong>Academic Background:</strong> 8th Semester Computer Science Engineering Student
                            </Typography>
                            
                            <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
                                <strong>Institution:</strong> KLS Gogte Institute of Technology, Belagavi
                            </Typography>
                            
                            <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
                                <strong>Project Context:</strong> This Infant Product Shop was developed as an internship project at Printson Smart Engineers, demonstrating full-stack web development skills and e-commerce platform expertise.
                            </Typography>
                            
                            <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
                                <strong>Technologies Used:</strong> React.js, Node.js, MongoDB, Material-UI, Express.js, and modern web development practices.
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            {/* Company Details */}
            <Paper sx={{ p: 4, mb: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                    Company Information
                </Typography>
                
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium', color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Business sx={{ fontSize: 20 }} />
                                Internship Company
                            </Typography>
                            <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                Printson Smart Engineers
                            </Typography>
                        </Box>
                        
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium', color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <School sx={{ fontSize: 20 }} />
                                Educational Institution
                            </Typography>
                            <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                KLS Gogte Institute of Technology<br />
                                Department of Computer Science Engineering<br />
                                Belagavi, Karnataka
                            </Typography>
                        </Box>
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium', color: '#2E7D32', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Code sx={{ fontSize: 20 }} />
                                Project Highlights
                            </Typography>
                            <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                • Full-stack e-commerce platform<br />
                                • User authentication and authorization<br />
                                • Product management and categorization<br />
                                • Shopping cart and wishlist functionality<br />
                                • Order tracking and management<br />
                                • Responsive design for all devices
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            {/* Contact Information */}
            <Paper sx={{ p: 4, mb: 4 }}>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32', mb: 3 }}>
                    Get in Touch
                </Typography>
                
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                            <Email sx={{ color: '#2E7D32' }} />
                            <Typography variant="body2">
                                <strong>Email:</strong> infantproductshop@gmail.com
                            </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                            <Phone sx={{ color: '#2E7D32' }} />
                            <Typography variant="body2">
                                <strong>Phone:</strong> +91 9876543210
                            </Typography>
                        </Box>
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <LocationOn sx={{ color: '#2E7D32' }} />
                            <Typography variant="body2">
                                <strong>Support Hours:</strong><br />
                                9 AM - 9 PM, 7 days a week
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            {/* Acknowledgment */}
            <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    Special Thanks to all the Users
                </Typography>
                
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Thank you for choosing Infant Product Shop for your baby's needs!
                </Typography>
            </Paper>

            <Box sx={{ mt: 6, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    © 2024 Infant Product Shop.
                </Typography>
            </Box>
        </Container>
    );
};

export default AboutUs;
