const express = require('express');
const router = express.Router();
const PrasadBooking = require('../models/PrasadBooking');

// POST - Save prasad booking
router.post('/prasad-booking', async (req, res) => {
  try {
    const { userEmail, userName, userPhone, items, totalAmount, totalItems } = req.body;
    
    const prasadBooking = new PrasadBooking({
      userEmail,
      userName,
      userPhone,
      items,
      totalAmount,
      totalItems,
      bookingStatus: 'Confirmed',
      paymentStatus: 'Pending'
    });
    
    const savedBooking = await prasadBooking.save();
    
    res.status(201).json({
      success: true,
      message: 'Prasad booking saved successfully!',
      data: savedBooking
    });
    
  } catch (error) {
    console.error('Prasad booking error:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// GET - Get all prasad bookings (for admin)
router.get('/prasad-bookings', async (req, res) => {
  try {
    const bookings = await PrasadBooking.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET - Get prasad bookings by email
router.get('/prasad-bookings/:email', async (req, res) => {
  try {
    const bookings = await PrasadBooking.find({ userEmail: req.params.email });
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;