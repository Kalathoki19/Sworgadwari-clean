
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  date: {
    type: String,
    required: [true, 'Date is required']
  },
  time: {
    type: String,
    required: [true, 'Time is required']
  },
  numberOfPeople: {
    type: Number,
    required: true,
    min: 1,
    max: 50
  },
  poojaType: {
    type: String,
    enum: ['regular', 'vip', 'premium'],
    default: 'regular'
  },
  accommodation: {
    type: String,
    enum: ['yes', 'no'],
    default: 'no'
  },
  specialRequests: {
    type: String,
    default: ''
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
