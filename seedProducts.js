const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Sample infant products
const sampleProducts = [
    {
        name: "Pampers Diapers - 24",
        price: 320,
        category: "Diapers",
        image: "/Diaper24.png",
        description: "Soft and comfortable diapers for newborns and infants. Extra absorbent and leak-proof.",
        sizes: ["NB", "S", "M", "L"]
    },
    {
        name: "MamyPoko pants - 40",
        price: 400,
        category: "Diapers",
        image: "/Diaper40.png",
        description: "Extra Absorb. Our first Deep sleep diaper which helps in deep and better-quality sleep for babies.",
        sizes: ["NB", "S", "M", "L"]
    },
    {
        name: "Formula Milk - 900g",
        price: 780,
        category: "Feeding",
        image: "/milkformula.png",
        description: "Nutritious baby formula with essential vitamins and minerals for healthy growth.",
        sizes: ["0-3 months", "3-6 months", "6-9 months", "9-12 months"]
    },
    {
        name: "Feeding Bottle - 250ml",
        price: 299,
        category: "Feeding",
        image: "/feedingbottle.png",
        description: "BPA-free feeding bottle with anti-colic nipple. Easy to clean and assemble."
    },
    {
        name: "Onesie Cotton Cloth",
        price: 479,
        category: "Clothing",
        image: "/onisie1.png",
        description: "100% cotton onesie for babies. Soft, breathable, and comfortable for all-day wear.",
        sizes: ["0-3 months", "3-6 months", "6-9 months", "9-12 months"]
    },
    {
        name: "Cotton Cloth set",
        price: 249,
        category: "Clothing",
        image: "/cloth.png",
        description: "100% cotton shirt and shorts set for babies. Soft, breathable, and comfortable for all-day wear.",
        sizes: ["0-3 months", "3-6 months", "6-9 months", "9-12 months"]
    },
    {
        name: "Baby Pacifier - 2 Pack",
        price: 170,
        category: "Accessories",
        image: "/pacifier.png",
        description: "Orthodontic pacifiers designed for baby's comfort and oral development."
    },
    {
        name: "Nail cutter set",
        price: 277,
        category: "Accessories",
        image: "/nail.png",
        description: "This baby nail cutter set is a specialized, compact grooming kit designed for safe infant nail care and specialized clippers."
    },
     {
        name: "Silicon Bibs",
        price: 380,
        category: "Accessories",
        image: "/bibs.png",
        description: "ade with 100% food grade silicone material, which is absolutely safe for babies and toddlers who are in teething phase."
    },
    {
        name: "Baby Shampoo - 200ml",
        price: 429,
        category: "Bath & Care",
        image: "/shampoo.png",
        description: "Tear-free baby shampoo with natural ingredients. Gentle on baby's sensitive scalp."
    },
    {
        name: "Sebamed body wash- 400ml",
        price: 1040,
        category: "Bath & Care",
        image: "/bodywash.png",
        description: "Sebamed Liquid Face & Body Wash is a soap-free, dermatologically tested cleanser designed to maintain a pH of 5.5, supporting the skin's natural moisture barrier."
    },
    {
        name: "Tedibar soap - 75g",
        price: 190,
        category: "Bath & Care",
        image: "/soap.png",
        description: "Tedibar bathing bar is the #1 Pediatrician Prescribed* moisturising bar for babies. It is 100% soap free so does not adversely affect skin barrier."
    },
    {
        name: "Baby Toy",
        price: 189,
        category: "Toys",
        image: "/toy1.png",
        description: "Soft rattle toy that helps develop baby's sensory skills and hand-eye coordination."
    },
    {
        name: "Toys set",
        price: 395,
        category: "Toys",
        image: "/toys2.png",
        description: "A set of colorful baby rattles designed in fun shapes like animals and rings to attract and engage infants. These lightweight toys help develop sensory skills and hand-eye coordination while keeping babies entertained."
    },
    {
        name: "Toys set",
        price: 739,
        category: "Toys",
        image: "/toy3.png",
        description: "A small, soft toy made from gentle, baby-safe fabric, perfect for little hands to hold and cuddle."
    },
    {
        name: "Baby Blanket - Fleece",
        price: 601,
        category: "Bedding",
        image: "/blanket.png",
        description: "Ultra-soft fleece blanket perfect for keeping baby warm and cozy."
    }
];

// Function to seed products
const seedProducts = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected ✅');

        // Clear existing products
        await Product.deleteMany({});
        console.log('Existing products cleared');

        // Add sample products
        await Product.insertMany(sampleProducts);
        console.log('Sample products added successfully!');

        // Disconnect from database
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');

    } catch (error) {
        console.error('Error seeding products:', error.message);
        process.exit(1);
    }
};

// Run the seed function
seedProducts();
