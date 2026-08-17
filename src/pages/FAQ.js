import React from 'react';
import {
    Container,
    Typography,
    Box,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Button
} from '@mui/material';
import {
    ExpandMore,
    ArrowBack
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const FAQ = () => {
    const navigate = useNavigate();

    const faqs = [
        {
            question: "How do I place an order?",
            answer: "Browse our products catalog, select the items you want, choose the correct size if applicable, and add them to your cart. Then proceed to checkout and follow the payment instructions."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We currently accept cash on delivery only. Online payments will be available soon."
        },
        {
            question: "How long does delivery take?",
            answer: "Standard delivery takes 3-5 business days within major cities. For remote areas, delivery may take 5-7 business days. Express delivery (1-2 days) is available for select products."
        },
        {
            question: "What is your cancellation policy?",
            answer: "You can cancel your order within 24 hours of placing it. After 24 hours, orders cannot be cancelled as they enter processing phase. Refunds for cancelled orders are processed within 3-5 business days."
        },
        {
            question: "Do you have baby size guides?",
            answer: "Yes! Each clothing product has detailed size charts based on age and weight. For diapers, we have sizes NB, S, M, L. For clothes, we categorize by age ranges: 0-3 months, 3-6 months, 6-9 months, and 9-12 months."
        },
        {
            question: "Are your products safe for babies?",
            answer: "Absolutely! All our products are BPA-free, phthalate-free, and meet international safety standards. We source from certified manufacturers and regularly test our products for safety."
        },
        {
            question: "What if I receive a damaged item?",
            answer: "Please contact us immediately with photos of the damaged item and packaging. We'll arrange for a replacement or full refund within 24 hours. No need to return the damaged item."
        },
        {
            question: "Do you have a physical store?",
            answer: "Currently, we are online-only to keep our prices competitive. However, we have pickup points in major cities where you can collect your orders."
        },
        {
            question: "How do I contact customer support?",
            answer: "You can reach our customer support team via email at infantproductshop@gmail.com or call us at +91 9876543210 BABY-HELP. Support is available 9 AM to 9 PM, 7 days a week."
        }
    ];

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
                Frequently Asked Questions
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, textAlign: 'center', color: 'text.secondary' }}>
                Find answers to common questions about our products and services
            </Typography>

            {faqs.map((faq, index) => (
                <Accordion 
                    key={index} 
                    sx={{ 
                        mb: 2,
                        '&:before': {
                            display: 'none'
                        },
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMore sx={{ color: '#2E7D32' }} />}
                        sx={{ 
                            backgroundColor: '#f8f9fa',
                            '&:hover': {
                                backgroundColor: '#e8f5e8'
                            }
                        }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 'medium', color: '#2E7D32' }}>
                            {faq.question}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails sx={{ backgroundColor: '#ffffff', p: 3 }}>
                        <Typography variant="body1" sx={{ lineHeight: 1.6, color: '#555' }}>
                            {faq.answer}
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            ))}

            <Box sx={{ mt: 6, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                    Still have questions? Contact our customer support team for personalized assistance.
                </Typography>
            </Box>
        </Container>
    );
};

export default FAQ;
