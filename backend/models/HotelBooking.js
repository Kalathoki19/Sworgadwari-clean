const mongoose = require('mongoose');

const hotelBookingSchema = new mongoose.Schema({
  guestName: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  accommodationType: { type: String, required: true },
  roomType: { type: String, required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  numberOfNights: { type: Number, default: 1 },
  numberOfGuests: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  bookingStatus: { type: String, default: 'Confirmed' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HotelBooking', hotelBookingSchema);