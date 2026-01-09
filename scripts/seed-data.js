require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(async () => {
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Cleared existing products');

    const products = [
        {
            name: 'Laptop Pro 15"',
            description: 'High-performance laptop with 16GB RAM and 512GB SSD. Perfect for developers and creative professionals.',
            price: 1299.99,
            category: 'electronics',
            stock: 50,
            featured: true,
            image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'
        },
        {
            name: 'Wireless Headphones',
            description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal clear sound.',
            price: 299.99,
            category: 'electronics',
            stock: 100,
            featured: true,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
        },
        {
            name: 'Smart Watch',
            description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications.',
            price: 399.99,
            category: 'electronics',
            stock: 75,
            featured: true,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
        },
        {
            name: '4K Camera',
            description: 'Professional 4K camera with interchangeable lenses and advanced image stabilization.',
            price: 1899.99,
            category: 'electronics',
            stock: 25,
            featured: false,
            image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400'
        },
        {
            name: 'Cotton T-Shirt',
            description: '100% organic cotton t-shirt available in multiple colors. Comfortable and breathable.',
            price: 29.99,
            category: 'clothing',
            stock: 200,
            featured: false,
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'
        },
        {
            name: 'Denim Jeans',
            description: 'Classic blue denim jeans with a modern fit. Durable and stylish for everyday wear.',
            price: 79.99,
            category: 'clothing',
            stock: 150,
            featured: true,
            image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'
        },
        {
            name: 'Winter Jacket',
            description: 'Warm and waterproof winter jacket with insulated lining. Perfect for cold weather.',
            price: 149.99,
            category: 'clothing',
            stock: 80,
            featured: false,
            image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'
        },
        {
            name: 'Running Shoes',
            description: 'Lightweight running shoes with excellent cushioning and support for long-distance runs.',
            price: 119.99,
            category: 'clothing',
            stock: 120,
            featured: true,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'
        },
        {
            name: 'JavaScript: The Good Parts',
            description: 'Essential guide to JavaScript programming language. Learn the best practices and avoid common pitfalls.',
            price: 34.99,
            category: 'books',
            stock: 60,
            featured: false,
            image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'
        },
        {
            name: 'Clean Code',
            description: 'A handbook of agile software craftsmanship. Learn to write code that is clean, maintainable, and elegant.',
            price: 42.99,
            category: 'books',
            stock: 55,
            featured: true,
            image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400'
        },
        {
            name: 'Design Patterns',
            description: 'Elements of reusable object-oriented software. Essential reading for software developers.',
            price: 49.99,
            category: 'books',
            stock: 40,
            featured: false,
            image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400'
        },
        {
            name: 'Coffee Table',
            description: 'Modern coffee table with sleek design and storage space. Made from sustainable wood.',
            price: 299.99,
            category: 'home',
            stock: 30,
            featured: false,
            image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400'
        },
        {
            name: 'Indoor Plant - Monstera',
            description: 'Beautiful Monstera plant in decorative pot. Perfect for adding life to any room.',
            price: 49.99,
            category: 'home',
            stock: 90,
            featured: false,
            image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400'
        },
        {
            name: 'LED Desk Lamp',
            description: 'Adjustable LED desk lamp with multiple brightness levels and USB charging port.',
            price: 59.99,
            category: 'home',
            stock: 110,
            featured: false,
            image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400'
        },
        {
            name: 'Throw Pillow Set',
            description: 'Set of 4 decorative throw pillows in complementary colors. Soft and comfortable.',
            price: 69.99,
            category: 'home',
            stock: 85,
            featured: false,
            image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400'
        }
    ];

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products successfully!`);

    mongoose.connection.close();
    console.log('Database connection closed');
}).catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
});
