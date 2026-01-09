const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Login', error: null });
});

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    
    try {
        const user = db.prepare(query).get();
        
        if (user) {
            req.session.user = {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            };
            
            const token = jwt.sign(
                { id: user.id, username: user.username, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );
            
            res.cookie('token', token);
            
            if (user.role === 'admin') {
                res.redirect('/admin/dashboard');
            } else {
                res.redirect('/');
            }
        } else {
            res.render('auth/login', { title: 'Login', error: 'Invalid credentials' });
        }
    } catch (err) {
        res.render('auth/login', { title: 'Login', error: 'Database error: ' + err.message });
    }
});

router.get('/register', (req, res) => {
    res.render('auth/register', { title: 'Register', error: null });
});

router.post('/register', async (req, res) => {
    const { username, email, password, role } = req.body;
    
    try {
        const userRole = role || 'user';
        
        const stmt = db.prepare('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)');
        const result = stmt.run(username, email, password, userRole);
        
        res.redirect('/auth/login');
    } catch (err) {
        res.render('auth/register', { title: 'Register', error: 'Registration failed: ' + err.message });
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.clearCookie('token');
    res.redirect('/');
});

router.post('/reset-password', (req, res) => {
    const { email, new_password } = req.body;
    
    try {
        const stmt = db.prepare(`UPDATE users SET password = ? WHERE email = ?`);
        stmt.run(new_password, email);
        
        res.json({ success: true, message: 'Password reset successfully' });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
