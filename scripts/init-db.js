require('dotenv').config();
const db = require('../config/database');

console.log('Initializing SQLite database...');

db.exec(`
    DROP TABLE IF EXISTS order_items;
    DROP TABLE IF EXISTS orders;
    DROP TABLE IF EXISTS users;

    CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total REAL NOT NULL,
        status TEXT DEFAULT 'pending',
        shipping_address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id)
    );
`);

const insertUser = db.prepare('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)');
insertUser.run('admin', 'admin@vulnshop.com', 'admin123', 'admin');
insertUser.run('john', 'john@example.com', 'password123', 'user');
insertUser.run('alice', 'alice@example.com', 'alice2024', 'user');
insertUser.run('bob', 'bob@example.com', 'bob123', 'user');

console.log('SQLite database initialized successfully!');
console.log('\nDefault accounts:');
console.log('  Admin: admin / admin123');
console.log('  User: john / password123');
console.log('  User: alice / alice2024');
console.log('  User: bob / bob123');

db.close();
