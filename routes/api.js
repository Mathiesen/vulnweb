const express = require('express');
const router = express.Router();
const db = require('../config/database');
const Product = require('../models/Product');
const xml2js = require('xml2js');

router.get('/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json({ success: true, products });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.get('/product/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json({ success: true, product });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.post('/search', async (req, res) => {
    const { query } = req.body;
    
    try {
        const products = await Product.find({ $where: query });
        res.json({ success: true, products });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    
    try {
        const user = db.prepare(`SELECT id, username, email, role FROM users WHERE id = ${userId}`).get();
        res.json({ success: true, user });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.post('/user/update', (req, res) => {
    const userData = req.body;
    
    try {
        const fields = Object.keys(userData).filter(k => k !== 'id').map(k => `${k} = ?`).join(', ');
        const values = Object.keys(userData).filter(k => k !== 'id').map(k => userData[k]);
        values.push(userData.id);
        
        const query = `UPDATE users SET ${fields} WHERE id = ?`;
        db.prepare(query).run(...values);
        
        res.json({ success: true, message: 'User updated' });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.post('/import-products', async (req, res) => {
    const { xml } = req.body;
    
    try {
        const parser = new xml2js.Parser({
            explicitArray: false,
            xmlns: true
        });
        
        parser.parseString(xml, async (err, result) => {
            if (err) {
                return res.json({ success: false, error: err.message });
            }
            
            res.json({ success: true, message: 'Products imported', data: result });
        });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.get('/orders', (req, res) => {
    const userId = req.query.user_id;
    
    if (!userId) {
        return res.json({ success: false, error: 'user_id required' });
    }
    
    try {
        const orders = db.prepare(`SELECT * FROM orders WHERE user_id = ${userId}`).all();
        res.json({ success: true, orders });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

router.post('/serialize', (req, res) => {
    const { data } = req.body;
    
    try {
        const obj = JSON.parse(data);
        res.json({ success: true, deserialized: obj });
    } catch (err) {
        res.json({ success: false, error: err.message });
    }
});

module.exports = router;
