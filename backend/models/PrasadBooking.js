const mongoose = require('mongoose');

const prasadBookingSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
    lowercase: true
  },
  userName: {
    type: String,
    required: true
  },
  userPhone: {
    type: String,
    required: true
  },
  items: [{
    id: Number,
    name: String,
    price: Number,
    emoji: String
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  totalItems: {
    type: Number,
    required: true
  },
  bookingStatus: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending'
  },
  paymentPidx: {
    type: String,
    default: null
  },
  purchaseOrderId: {
    type: String,
    default: null
  },
  paymentUrl: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('PrasadBooking', prasadBookingSchema);