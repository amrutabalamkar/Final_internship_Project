const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');

const router = express.Router();

// POST /api/customers/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Validate all fields before touching the database
    const fields = {};

    if (!name || name.trim().length < 2) {
      fields.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      fields.email = 'Enter a valid email address';
    }

    const phoneDigits = phone ? phone.replace(/[^0-9]/g, '') : '';
    const phoneRegex = /^[0-9]{7,15}$/;
    if (!phone || !phoneRegex.test(phoneDigits)) {
      fields.phone = 'Enter a valid phone number';
    }

    const passwordMixRegex = /(?=.*[a-zA-Z])(?=.*[0-9])/;
    if (!password || password.length < 8 || !passwordMixRegex.test(password)) {
      fields.password = 'Password must be at least 8 characters and contain a letter and a number';
    }

    if (Object.keys(fields).length > 0) {
      return res.status(400).json({ error: 'Validation failed', fields });
    }

    // Check if email already registered
    const existing = await Customer.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    // Hash password and create customer
    const passwordHash = await bcrypt.hash(password, 10);
    const customer = await Customer.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      passwordHash
    });

    // Sign JWT
    const token = jwt.sign({ customerId: customer._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({
      token,
      customer: { name: customer.name, email: customer.email, phone: customer.phone }
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
});

// POST /api/customers/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    const fields = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      fields.email = 'Enter a valid email address';
    }

    if (!password) {
      fields.password = 'Password is required';
    }

    if (Object.keys(fields).length > 0) {
      return res.status(400).json({ error: 'Validation failed', fields });
    }

    // Find customer
    const customer = await Customer.findOne({ email: email.toLowerCase().trim() });
    if (!customer) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, customer.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // Sign JWT
    const token = jwt.sign({ customerId: customer._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({
      token,
      customer: { name: customer.name, email: customer.email, phone: customer.phone }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed. Please try again.' });
  }
});

module.exports = router;
