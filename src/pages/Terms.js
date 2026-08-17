import React from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    Divider
} from '@mui/material';
import {
    ArrowBack
    
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Terms = () => {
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
                Terms & Conditions
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, textAlign: 'center', color: 'text.secondary' }}>
                Please read our terms and conditions carefully before using our services
            </Typography>

            <Paper sx={{ p: 4, mb: 4 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    1. Acceptance of Terms
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    By accessing and using Infant Product Shop, you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our website or services.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    2. Products and Services
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    We offer baby products including clothing, diapers, feeding items, toys, and accessories. All products are described accurately on our website. We strive to provide high-quality, safe products for infants and toddlers.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Product Information:</strong> We make every effort to display accurate product information, including prices, descriptions, and images. However, we do not warrant that product descriptions or images are error-free.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Pricing:</strong> All prices are displayed in Indian Rupees (₹) and are subject to change without notice. Prices do not include shipping or handling charges unless otherwise specified.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    3. Orders and Payment
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Order Acceptance:</strong> When you place an order, you will receive an order confirmation email. Your order constitutes acceptance of our terms and conditions.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Payment Methods:</strong> We currently accept cash on delivery only. Online payments will be available soon.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Order Cancellation:</strong> You can cancel your order within 24 hours of placement for a full refund. After 24 hours, cancellation is not possible.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    4. Shipping and Delivery
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Standard Delivery:</strong> 3-5 business days within major cities. For remote areas, delivery may take 5-7 business days. Express delivery (1-2 days) is available for select products.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Shipping Charges:</strong> Shipping charges may apply based on order value and delivery location. Free shipping is available for orders above ₹499.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Delivery Address:</strong> Please ensure accurate delivery address is provided. We are not responsible for deliveries to incorrect addresses.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    5. Cancellation and Refunds
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Cancellation Policy:</strong> You can cancel your order within 24 hours of placing it. After 24 hours, orders cannot be cancelled as they enter processing phase.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Refund Process:</strong> Refunds are processed within 5-7 business days after we receive the returned item. Shipping charges for returns are borne by the customer unless the return is due to our error.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Defective Items:</strong> For defective items, please contact us within 48 hours of delivery. We will arrange for replacement or full refund without additional charges.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    6. Product Safety and Quality
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Safety Standards:</strong> All our products are BPA-free, phthalate-free, and meet international safety standards for infant products.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Quality Assurance:</strong> We source from certified manufacturers and regularly test our products for safety and quality. If you receive a product that doesn't meet quality standards, please contact us immediately.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    7. Intellectual Property
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    All content on this website, including product images, descriptions, and designs, is the property of Infant Product Shop and is protected by copyright and other intellectual property laws. Unauthorized use is prohibited.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    8. Privacy and Data Protection
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Information Collection:</strong> We collect personal information necessary for order processing and customer service. This includes name, email, phone number, and delivery address.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Data Usage:</strong> Your information is used solely for order processing, customer service, and improving our services. We do not sell or share your personal information with third parties.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Data Security:</strong> We implement appropriate security measures to protect your personal information during transmission and storage.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    9. Limitation of Liability
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    Infant Product Shop shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our products or services. Our maximum liability is limited to the purchase price of the product.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    10. Contact Information
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Customer Support:</strong> You can reach our customer support team via email at infantproductshop@gmail.com or call us at +91 9876543210 BABY-HELP. Support is available 9 AM to 9 PM, 7 days a week.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Business Address:</strong> Infant Product Shop, 123 Baby Street, Infant City, State 12345, India.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    11. Changes to Terms
                </Typography>
                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services constitutes acceptance of any modified terms.
                </Typography>

                <Typography variant="body2" paragraph sx={{ mb: 2, lineHeight: 1.6 }}>
                    <strong>Governing Law:</strong> These terms and conditions are governed by and construed in accordance with the laws of India.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
                    12. Dispute Resolution
                </Typography>
                <Typography variant="body2" paragraph sx={{ lineHeight: 1.6 }}>
                    If you have any disputes regarding our services, please contact us first. We will make every effort to resolve any issues amicably and in good faith.
                </Typography>
            </Paper>

            <Box sx={{ mt: 6, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </Typography>
            </Box>
        </Container>
    );
};

export default Terms;
