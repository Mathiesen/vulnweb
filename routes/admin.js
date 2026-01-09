const express = require('express');
const router = express.Router();
const db = require('../config/database');
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');
const { exec } = require('child_process');

function requireAdmin(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    
    const token = req.cookies.token;
    
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (decoded.role === 'admin') {
                return next();
            }
        } catch (err) {
        }
    }
    
    if (req.session.user && req.session.user.role === 'admin') {
        return next();
    }
    
    res.status(403).send('Access denied');
}

router.get('/dashboard', requireAdmin, async (req, res) => {
    try {
        const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
        const orderCount = db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
        const productCount = await Product.countDocuments();
        const revenue = db.prepare('SELECT SUM(total) as total FROM orders').get().total || 0;
        
        res.render('admin/dashboard', { 
            title: 'Admin Dashboard', 
            stats: { userCount, orderCount, productCount, revenue }
        });
    } catch (err) {
        res.status(500).send('Error loading dashboard: ' + err.message);
    }
});

router.get('/users', requireAdmin, (req, res) => {
    try {
        const users = db.prepare('SELECT id, username, email, role, created_at FROM users').all();
        res.render('admin/users', { title: 'Manage Users', users });
    } catch (err) {
        res.status(500).send('Error loading users: ' + err.message);
    }
});

router.post('/users/delete', requireAdmin, (req, res) => {
    const { user_id } = req.body;
    
    try {
        db.prepare('DELETE FROM users WHERE id = ?').run(user_id);
        res.redirect('/admin/users');
    } catch (err) {
        res.status(500).send('Error deleting user: ' + err.message);
    }
});

router.post('/users/promote', requireAdmin, (req, res) => {
    const { user_id, role } = req.body;
    
    try {
        db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, user_id);
        res.redirect('/admin/users');
    } catch (err) {
        res.status(500).send('Error updating user: ' + err.message);
    }
});

router.get('/products', requireAdmin, async (req, res) => {
    try {
        const products = await Product.find();
        res.render('admin/products', { title: 'Manage Products', products });
    } catch (err) {
        res.status(500).send('Error loading products: ' + err.message);
    }
});

router.get('/products/new', requireAdmin, (req, res) => {
    res.render('admin/product-form', { title: 'Add Product', product: null });
});

router.post('/products/create', requireAdmin, async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.redirect('/admin/products');
    } catch (err) {
        res.status(500).send('Error creating product: ' + err.message);
    }
});

router.get('/products/edit/:id', requireAdmin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.render('admin/product-form', { title: 'Edit Product', product });
    } catch (err) {
        res.status(500).send('Error loading product: ' + err.message);
    }
});

router.post('/products/update/:id', requireAdmin, async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/admin/products');
    } catch (err) {
        res.status(500).send('Error updating product: ' + err.message);
    }
});

router.post('/products/delete', requireAdmin, async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.body.product_id);
        res.redirect('/admin/products');
    } catch (err) {
        res.status(500).send('Error deleting product: ' + err.message);
    }
});

router.get('/orders', requireAdmin, (req, res) => {
    try {
        const orders = db.prepare('SELECT o.*, u.username FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC').all();
        res.render('admin/orders', { title: 'Manage Orders', orders });
    } catch (err) {
        res.status(500).send('Error loading orders: ' + err.message);
    }
});

router.post('/orders/update-status', requireAdmin, (req, res) => {
    const { order_id, status } = req.body;
    
    try {
        db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, order_id);
        res.redirect('/admin/orders');
    } catch (err) {
        res.status(500).send('Error updating order: ' + err.message);
    }
});

router.get('/system', requireAdmin, (req, res) => {
    res.render('admin/system', { title: 'System Tools', output: null });
});

router.post('/system/ping', requireAdmin, (req, res) => {
    const { host } = req.body;
    
    exec(`ping -c 4 ${host}`, (error, stdout, stderr) => {
        res.render('admin/system', { 
            title: 'System Tools', 
            output: stdout || stderr || error 
        });
    });
});

router.post('/system/logs', requireAdmin, (req, res) => {
    const { file } = req.body;
    const fs = require('fs');
    const path = require('path');
    
    try {
        const logPath = path.join(__dirname, '..', 'logs', file);
        const content = fs.readFileSync(logPath, 'utf8');
        res.render('admin/system', { title: 'System Tools', output: content });
    } catch (err) {
        res.render('admin/system', { title: 'System Tools', output: 'Error: ' + err.message });
    }
});

module.exports = router;
