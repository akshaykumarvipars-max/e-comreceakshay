const db = require('./database.js');

const newProducts = [
  { name: 'Executive Black Ballpoint Pen', price: 49.99, description: 'A sleek black executive ballpoint pen with professional silver accents.', image: '/placeholder' },
  { name: 'Gold-Trimmed Blue Fountain Pen', price: 129.99, description: 'A classic dark blue fountain pen with exquisite gold trim and a smooth golden nib.', image: '/placeholder' },
  { name: 'Metallic Blue Ballpoint Pen', price: 39.99, description: 'A metallic light blue ballpoint pen with a sleek modern design.', image: '/placeholder' },
  { name: 'Silver Metallic Twist Pen', price: 54.99, description: 'A minimalist silver metallic twist pen for stylish professionals.', image: '/placeholder' },
  { name: 'Premium Black & Gold Fountain Pen', price: 149.99, description: 'Luxurious black and gold fountain pen showcasing an intricate gold nib.', image: '/placeholder' }
];

const insertProduct = db.prepare('INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)');

let count = 0;
for (const p of newProducts) {
  insertProduct.run(p.name, p.price, p.description, p.image);
  count++;
}

console.log(`${count} products added successfully!`);
