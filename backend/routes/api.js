const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Helper function to calculate total
function calculateTotal(data) {
  let total = 0;
  
  if (data.poojaType === 'regular') total = 500;
  else if (data.poojaType === 'vip') total = 2500;
  else if (data.poojaType === 'premium') total = 5500;
  else if (data.poojaType === 'elite') total = 11000;
  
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
    console.log('Received visit booking request');
    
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
      bookingStatus: 'Pending',
      paymentStatus: 'Pending',
      status: 'pending'
    };
    bookingData.totalAmount = calculateTotal(bookingData);
    
    const booking = new Booking(bookingData);
    const savedBooking = await booking.save();
    
    res.status(201).json({ 
      success: true, 
      data: savedBooking, 
      message: 'Booking created. Complete payment to confirm your visit.'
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
    const statusMap = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled'
    };
    const requestedStatus = req.body.status;
    if (!statusMap[requestedStatus]) {
      return res.status(400).json({ success: false, error: 'Invalid booking status' });
    }

    const existingBooking = await Booking.findById(req.params.id);
    if (!existingBooking) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }
    if (requestedStatus === 'confirmed' && existingBooking.paymentStatus !== 'Paid') {
      return res.status(409).json({ success: false, error: 'Booking cannot be confirmed until payment is verified' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: requestedStatus, bookingStatus: statusMap[requestedStatus] },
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