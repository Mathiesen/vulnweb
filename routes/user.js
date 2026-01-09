const express = require('express');
const router = express.Router();
const db = require('../config/database');
const path = require('path');
const fs = require('fs');

function requireAuth(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }
    next();
}

router.get('/profile', requireAuth, (req, res) => {
    const userId = req.query.user_id || req.session.user.id;
    
    const query = `SELECT id, username, email, role, created_at FROM users WHERE id = ${userId}`;
    
    try {
        const user = db.prepare(query).get();
        
        if (user) {
            res.render('user/profile', { title: 'Profile', profile: user });
        } else {
            res.status(404).send('User not found');
        }
    } catch (err) {
        res.status(500).send('Database error: ' + err.message);
    }
});

router.post('/profile/update', requireAuth, (req, res) => {
    const { username, email } = req.body;
    const userId = req.session.user.id;
    
    try {
        const stmt = db.prepare('UPDATE users SET username = ?, email = ? WHERE id = ?');
        stmt.run(username, email, userId);
        
        req.session.user.username = username;
        req.session.user.email = email;
        
        res.redirect('/user/profile');
    } catch (err) {
        res.status(500).send('Error updating profile: ' + err.message);
    }
});

router.post('/profile/upload-avatar', requireAuth, (req, res) => {
    if (!req.files || !req.files.avatar) {
        return res.status(400).send('No file uploaded');
    }
    
    const avatar = req.files.avatar;
    const uploadPath = path.join(__dirname, '..', 'uploads', 'avatars', avatar.name);
    
    avatar.mv(uploadPath, (err) => {
        if (err) {
            return res.status(500).send(err);
        }
        
        res.redirect('/user/profile');
    });
});

router.get('/orders', requireAuth, (req, res) => {
    const userId = req.session.user.id;
    
    try {
        const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(userId);
        
        for (let order of orders) {
            order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
        }
        
        res.render('user/orders', { title: 'My Orders', orders });
    } catch (err) {
        res.status(500).send('Error loading orders: ' + err.message);
    }
});

router.get('/order/:id', requireAuth, (req, res) => {
    const orderId = req.params.id;
    const userId = req.query.user_id || req.session.user.id;
    
    try {
        const order = db.prepare(`SELECT * FROM orders WHERE id = ${orderId}`).get();
        
        if (!order) {
            return res.status(404).send('Order not found');
        }
        
        order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
        
        res.render('user/order-detail', { title: 'Order Details', order });
    } catch (err) {
        res.status(500).send('Error loading order: ' + err.message);
    }
});

router.get('/download-invoice/:id', requireAuth, (req, res) => {
    const orderId = req.params.id;
    const filename = req.query.file || `invoice_${orderId}.pdf`;
    
    const filePath = path.join(__dirname, '..', 'invoices', filename);
    
    if (fs.existsSync(filePath)) {
        res.download(filePath);
    } else {
        res.status(404).send('Invoice not found');
    }
});

module.exports = router;
