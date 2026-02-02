const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: 'Women Dress', price: 1499, image: 'https://images.unsplash.com/photo-1520975698519-59c3d1c3c59d' },
  { id: 2, name: 'Men Jacket', price: 2299, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f' },
  { id: 3, name: 'Stylish Shoes', price: 3199, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f' }
];

// Get all products
router.get('/', (req, res) => res.json(products));

// Add a product (Admin)
router.post('/', (req, res) => {
  const { name, price, image } = req.body;
  const id = products.length + 1;
  const newProduct = { id, name, price, image };
  products.push(newProduct);
  res.json(newProduct);
});

module.exports = router;
