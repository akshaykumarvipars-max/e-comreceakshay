const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, 'database.sqlite'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER,
    quantity INTEGER DEFAULT 1,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  );
`);

// Seed Admin (if not exists)
require('dotenv').config();
const adminEmail = process.env.ADMIN_EMAIL || 'admin@ecommerce.com';
const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

const user = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
if (!user) {
  const hashedPassword = bcrypt.hashSync(adminPass, 10);
  db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)').run('Admin User', adminEmail, hashedPassword, 'admin');
}

// Seed initial products (if empty)
const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
if (productCount.count === 0) {
  const products = [
    { name: 'Smartphone Ultra', price: 999.00, description: 'Latest flagship smartphone with stunning OLED display and advanced cameras.', image: '/images/phone.jpg' },
    { name: 'Wireless Headphones', price: 199.00, description: 'Noise-canceling headphones with premium build and crystalline sound.', image: '/images/headphones.jpg' },
    { name: 'Smartwatch Pro', price: 299.00, description: 'Track your health and stay connected with this stylish smartwatch.', image: '/images/watch.jpg' },
    { name: 'Gaming Console Z', price: 499.00, description: 'Next-gen gaming power with blazing-fast storage and ray tracing.', image: '/images/console.jpg' }
  ];
  const insertProduct = db.prepare('INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)');
  for (const p of products) {
    insertProduct.run(p.name, p.price, p.description, p.image);
  }
}

module.exports = db;
