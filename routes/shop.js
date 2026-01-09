const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Review = require('../models/Review');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find({ featured: true }).limit(8);
        res.render('shop/index', { title: 'VulnShop - Home', products });
    } catch (err) {
        res.status(500).send('Error loading products');
    }
});

router.get('/products', async (req, res) => {
    try {
        const category = req.query.category;
        const search = req.query.search;
        
        let query = {};
        
        if (category) {
            query.category = category;
        }
        
        if (search) {
            query.$where = `this.name.toLowerCase().includes('${search.toLowerCase()}') || this.description.toLowerCase().includes('${search.toLowerCase()}')`;
        }
        
        const products = await Product.find(query);
        res.render('shop/products', { title: 'Products', products, search, category });
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

router.get('/product/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        const reviews = await Review.find({ product_id: req.params.id }).sort({ created_at: -1 });
        
        if (!product) {
            return res.status(404).send('Product not found');
        }
        
        res.render('shop/product-detail', { title: product.name, product, reviews });
    } catch (err) {
        res.status(500).send('Error loading product');
    }
});

router.post('/product/:id/review', async (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    
    try {
        const { rating, comment } = req.body;
        
        const review = new Review({
            product_id: req.params.id,
            user_id: req.session.user.id,
            username: req.session.user.username,
            rating: rating,
            comment: comment
        });
        
        await review.save();
        res.redirect('/product/' + req.params.id);
    } catch (err) {
        res.status(500).send('Error submitting review');
    }
});

router.post('/cart/add', (req, res) => {
    const { product_id, product_name, price, quantity } = req.body;
    
    if (!req.session.cart) {
        req.session.cart = [];
    }
    
    const existingItem = req.session.cart.find(item => item.product_id === product_id);
    
    if (existingItem) {
        existingItem.quantity = parseInt(existingItem.quantity) + parseInt(quantity);
    } else {
        req.session.cart.push({
            product_id,
            product_name,
            price: parseFloat(price),
            quantity: parseInt(quantity)
        });
    }
    
    res.redirect('/cart');
});

router.get('/cart', (req, res) => {
    const cart = req.session.cart || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.render('shop/cart', { title: 'Shopping Cart', cart, total });
});

router.post('/cart/remove', (req, res) => {
    const { product_id } = req.body;
    
    if (req.session.cart) {
        req.session.cart = req.session.cart.filter(item => item.product_id !== product_id);
    }
    
    res.redirect('/cart');
});

router.post('/cart/update', (req, res) => {
    const { product_id, quantity } = req.body;
    
    if (req.session.cart) {
        const item = req.session.cart.find(i => i.product_id === product_id);
        if (item) {
            item.quantity = parseInt(quantity);
        }
    }
    
    res.redirect('/cart');
});

router.get('/checkout', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    
    const cart = req.session.cart || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.render('shop/checkout', { title: 'Checkout', cart, total });
});

router.post('/checkout', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    
    const db = require('../config/database');
    const cart = req.session.cart || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const { shipping_address, payment_method } = req.body;
    
    try {
        const orderStmt = db.prepare('INSERT INTO orders (user_id, total, status, shipping_address) VALUES (?, ?, ?, ?)');
        const orderResult = orderStmt.run(req.session.user.id, total, 'pending', shipping_address);
        const orderId = orderResult.lastInsertRowid;
        
        const itemStmt = db.prepare('INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES (?, ?, ?, ?, ?)');
        
        for (const item of cart) {
            itemStmt.run(orderId, item.product_id, item.product_name, item.quantity, item.price);
        }
        
        req.session.cart = [];
        
        res.redirect('/user/orders');
    } catch (err) {
        res.status(500).send('Error processing order: ' + err.message);
    }
});

module.exports = router;
