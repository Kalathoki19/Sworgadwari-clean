const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { sendPujaBookingEmail } = require('../services/emailService');

// Helper function to calculate total
function calculateTotal(data) {
  let total = 0;
  
  if (data.poojaType === 'regular') total = 500;
  else if (data.poojaType === 'vip') total = 2500;
  else if (data.poojaType === 'premium') total = 5500;
  
  if (data.numberOfPeople > 1) {
    total += (data.numberOfPeople - 1) * 300;
  }
  
  if (data.accommodation === 'yes') {
    total += 1500;
  }
  
  return total;
}

// Create new booking with email
router.post('/bookings', async (req, res) => {
  try {
    console.log('Received booking data:', req.body);
    
    const bookingData = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      date: req.body.date,
      time: req.body.time,
      numberOfPeople: req.body.numberOfPeople || 1,
      poojaType: req.body.poojaType || 'regular',
      accommodation: req.body.accommodation || 'no',
      specialRequests: req.body.specialRequests || '',
      totalAmount: req.body.totalAmount || calculateTotal(req.body),
      bookingStatus: 'Confirmed'
    };
    
    const booking = new Booking(bookingData);
    const savedBooking = await booking.save();
    
    //  Send email confirmation
    try {
      await sendPujaBookingEmail(savedBooking);
      console.log(` Puja confirmation email sent to: ${savedBooking.email}`);
    } catch (emailError) {
      console.error(' Email sending failed:', emailError.message);
    }
    
    res.status(201).json({ 
      success: true, 
      data: savedBooking, 
      message: ' Booking successful! Check your email for confirmation.'
    });
  } catch (error) {
    console.error('❌ Booking error:', error);
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get all bookings
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update booking status
router.put('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus: req.body.status },
      { new: true, runValidators: true }
    );
    
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }
    
    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Delete booking
router.delete('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }
    res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;