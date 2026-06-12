const express = require('express');
const router = express.Router();

// @route   GET /api/properties
// @desc    Return all mock properties
// @access  Public
router.get('/', (req, res) => {
  res.json(properties);
});

// mocked properties
const properties = [
  {
    id: '1',
    name: 'Luxury Downtown Apartment',
    location: 'New York, NY',
    price: 450000,
    image:
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1470&q=80',
    annualYield: 8.2,
  },
  {
    id: '2',
    name: 'Beachfront Villa',
    location: 'Miami, FL',
    price: 1200000,
    image:
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1470&q=80',
    annualYield: 10.5,
  },
  {
    id: '3',
    name: 'Modern Office Building',
    location: 'Chicago, IL',
    price: 3500000,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1470&q=80',
    annualYield: 7.8,
  },
  {
    id: '4',
    name: 'Mountain Retreat',
    location: 'Aspen, CO',
    price: 875000,
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1530&q=80',
    annualYield: 9.1,
  },
  {
    id: '5',
    name: 'Urban Retail Space',
    location: 'Austin, TX',
    price: 680000,
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1374&q=80',
    annualYield: 8.7,
  },
  {
    id: '6',
    name: 'Historic Brownstone',
    location: 'Boston, MA',
    price: 1850000,
    image:
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1467&q=80',
    annualYield: 6.9,
  },
];


module.exports = router;
