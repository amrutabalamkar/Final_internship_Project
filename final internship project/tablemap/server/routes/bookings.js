const express = require('express');
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');
const customerAuthMiddleware = require('../middleware/customerAuthMiddleware');

const router = express.Router();

// Time slot constants — use en dash (U+2013), not a hyphen
const TIME_SLOTS = [
  '12:00 PM \u2013 1:00 PM',
  '1:00 PM \u2013 2:00 PM',
  '7:00 PM \u2013 8:00 PM',
  '8:00 PM \u2013 9:00 PM',
  '9:00 PM \u2013 10:00 PM',
];

router.get('/', authMiddleware, async (req, res) => {
  try {
    const filter = {};
    if (req.query.date) filter.date = req.query.date;
    if (req.query.status) filter.status = req.query.status;

    const bookings = await Booking.find(filter).sort({ date: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', customerAuthMiddleware, async (req, res) => {
  try {
    const { tableNumber, customerName, customerPhone, date, timeSlot, guestCount } =
      req.body;

    // Validate tableNumber
    if (!tableNumber || tableNumber < 1 || tableNumber > 16) {
      return res.status(400).json({ error: 'Invalid table number' });
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      return res.status(400).json({ error: 'Date must be in YYYY-MM-DD format' });
    }

    // Validate timeSlot
    if (!TIME_SLOTS.includes(timeSlot)) {
      return res.status(400).json({ error: 'Invalid time slot' });
    }

    const existing = await Booking.findOne({
      tableNumber,
      date,
      timeSlot,
      status: 'confirmed'
    });

    if (existing) {
      return res
        .status(409)
        .json({ error: 'This table is already booked for the selected date and time' });
    }

    const booking = await Booking.create({
      tableNumber,
      customerName,
      customerPhone,
      date,
      timeSlot,
      guestCount,
      customerId: req.customerId
    });

    res.status(201).json({ booking });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.patch('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
