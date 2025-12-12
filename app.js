const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// Serve images from backend folder at /images/*
app.use('/images', express.static(path.join(__dirname)));

let selectedProduct = null;

const products = [
  {
    id: 1,
    name: 'Bluetooth Speaker',
    price: 79,
    description: 'Portable speaker with strong bass and long battery life.',
    image: 'http://localhost:3000/images/bluetooth.jpg'
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 59,
    description: 'Comfortable headphones with clear sound and deep bass.',
    image: 'http://localhost:3000/images/headphone.jpg'
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: 44,
    description: 'Water-resistant backpack with laptop sleeve and storage.',
    image: 'http://localhost:3000/images/laptopBackpack.jpg'
  },
  {
    id: 4,
    name: 'Smartwatch',
    price: 39,
    description: 'Fitness tracker smartwatch with notifications and multi-band style.',
    image: 'http://localhost:3000/images/smartwatch.jpg'
  }
];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/select-product', (req, res) => {
  selectedProduct = req.body;
  res.json({ message: 'Product selected' });
});

app.get('/api/selected-product', (req, res) => res.json(selectedProduct));

app.post('/api/submit-order', (req, res) => {
  res.json({ message: 'Your item will be delivered soon.' });
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));
