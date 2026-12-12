const express = require('express');
const router = express.Router();
const HotelBooking = require('../models/HotelBooking');
const { sendHotelBookingEmail } = require('../services/emailService');

// Helper function to calculate total amount
function calculateHotelTotal(data) {
  const prices = {
    budget: 800,
    'mid-range': 1500,
    luxury: 3000,
    homestay: 600
  };
  
  let nights = 1;
  if (data.checkInDate && data.checkOutDate) {
    const checkIn = new Date(data.checkInDate);
    const checkOut = new Date(data.checkOutDate);
    nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    if (nights < 1) nights = 1;
  }
  
  const pricePerNight = prices[data.hotelType] || 800;
  return pricePerNight * nights;
}

// Create hotel booking with email
router.post('/hotel-bookings', async (req, res) => {
  try {
    console.log(' Received hotel booking:', req.body);
    
    // Calculate total if not provided
    if (!req.body.totalAmount) {
      req.body.totalAmount = calculateHotelTotal(req.body);
    }
    
    // Calculate nights
    if (req.body.checkInDate && req.body.checkOutDate) {
      const checkIn = new Date(req.body.checkInDate);
      const checkOut = new Date(req.body.checkOutDate);
      req.body.numberOfNights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      if (req.body.numberOfNights < 1) req.body.numberOfNights = 1;
    }
    
    const booking = new HotelBooking(req.body);
    const savedBooking = await booking.save();
    
    //  Send email confirmation (Don't block if fails)
    try {
      await sendHotelBookingEmail(savedBooking);
      console.log(`📧 Hotel confirmation email sent to: ${savedBooking.email}`);
    } catch (emailError) {
      console.error(' Email sending failed:', emailError.message);
      // Continue - booking is still successful
    }
    
    res.status(201).json({ 
      success: true, 
      message: ' Hotel booking confirmed! Check your email for details.',
      data: savedBooking 
    });
  } catch (error) {
    console.error(' Hotel booking error:', error);
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Get all hotel bookings
router.get('/hotel-bookings', async (req, res) => {
  try {
    const bookings = await HotelBooking.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get hotel booking by ID
router.get('/hotel-bookings/:id', async (req, res) => {
  try {
    const booking = await HotelBooking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update hotel booking status
router.put('/hotel-bookings/:id', async (req, res) => {
  try {
    const booking = await HotelBooking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus: req.body.bookingStatus },
      { new: true, runValidators: true }
    );
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete hotel booking
router.delete('/hotel-bookings/:id', async (req, res) => {
  try {
    const booking = await HotelBooking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;