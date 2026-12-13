const express = require('express');
const router = express.Router();
const PrasadBooking = require('../models/PrasadBooking');

const prasadCatalog = {
  1: { name: 'Special Laddu Prasad', price: 101, emoji: '🍪' },
  2: { name: 'Paan & Supari', price: 51, emoji: '🥥' },
  3: { name: 'Puja Thali Set', price: 251, emoji: '🪔' },
  4: { name: 'Rudraksha Mala', price: 501, emoji: '📿' },
  5: { name: 'Holy Cloth (Vastra)', price: 151, emoji: '🧣' },
  6: { name: 'Chandan & Kumkum', price: 81, emoji: '🎨' }
};

// POST - Save prasad booking
router.post('/prasad-booking', async (req, res) => {
  try {
    const { userEmail, userName, userPhone, items } = req.body;
    if (
      typeof userName !== 'string' || !userName.trim() ||
      typeof userEmail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail) ||
      typeof userPhone !== 'string' || !/^[0-9+()\-\s]{7,20}$/.test(userPhone) ||
      !Array.isArray(items) || items.length === 0 || items.length > 50
    ) {
      return res.status(400).json({ success: false, message: 'Enter valid contact details and at least one prasad item.' });
    }

    const verifiedItems = items.map((item) => {
      const itemId = Number(item?.id);
      if (!Number.isInteger(itemId) || !Object.hasOwn(prasadCatalog, itemId)) {
        throw new Error('The cart contains an invalid prasad item.');
      }
      return { id: itemId, ...prasadCatalog[itemId] };
    });
    const totalAmount = verifiedItems.reduce((sum, item) => sum + item.price, 0);

    const prasadBooking = new PrasadBooking({
      userEmail: userEmail.trim().toLowerCase(),
      userName: userName.trim(),
      userPhone: userPhone.trim(),
      items: verifiedItems,
      totalAmount,
      totalItems: verifiedItems.length,
      bookingStatus: 'Pending',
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