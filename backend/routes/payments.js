const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const PrasadBooking = require('../models/PrasadBooking');
const { sendPujaBookingEmail } = require('../services/emailService');
const { getFrontendUrl, initiatePayment, lookupPayment } = require('../services/khaltiPayment');

const router = express.Router();
const bookingTypes = {
  visit: { Model: Booking, label: 'Divine Visit' },
  prasad: { Model: PrasadBooking, label: 'Digital Prasad' }
};

function paymentMatchesBooking(payment, booking) {
  return Number(payment.total_amount) === booking.totalAmount * 100 &&
    payment.purchase_order_id === booking.purchaseOrderId;
}

async function confirmBooking(type, booking) {
  const alreadyPaid = booking.paymentStatus === 'Paid';
  booking.paymentStatus = 'Paid';
  booking.bookingStatus = 'Confirmed';
  booking.paymentUrl = null;
  if (type === 'visit') booking.status = 'confirmed';
  await booking.save();

  if (type === 'visit' && !alreadyPaid) {
    try {
      await sendPujaBookingEmail(booking);
    } catch (emailError) {
      console.error('Paid visit confirmation email failed:', emailError.message);
    }
  }
}

router.post('/payments/initiate', async (req, res) => {
  try {
    const { type, bookingId } = req.body;
    const bookingType = bookingTypes[type];

    if (!bookingType || !bookingId) {
      return res.status(400).json({ success: false, message: 'A valid booking type and booking ID are required.' });
    }
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({ success: false, message: 'Booking ID is invalid.' });
    }

    const booking = await bookingType.Model.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }
    if (!['Pending', 'Failed'].includes(booking.paymentStatus) || booking.bookingStatus !== 'Pending') {
      return res.status(409).json({ success: false, message: 'Only unpaid pending bookings can be paid.' });
    }

    const frontendUrl = getFrontendUrl(req.get('origin'));
    if (booking.paymentStatus === 'Pending' && booking.paymentPidx) {
      const previousPayment = await lookupPayment(booking.paymentPidx);
      if (!paymentMatchesBooking(previousPayment, booking)) {
        return res.status(400).json({ success: false, message: 'Previous payment did not match this booking.' });
      }
      if (previousPayment.status === 'Completed') {
        await confirmBooking(type, booking);
        const returnUrl = `${frontendUrl}/payment/return?type=${encodeURIComponent(type)}&bookingId=${encodeURIComponent(booking._id)}&pidx=${encodeURIComponent(booking.paymentPidx)}`;
        return res.json({ success: true, paymentUrl: returnUrl, pidx: booking.paymentPidx });
      }
      if (['Pending', 'Initiated'].includes(previousPayment.status) && booking.paymentUrl) {
        return res.json({ success: true, paymentUrl: booking.paymentUrl, pidx: booking.paymentPidx });
      }
      if (['Expired', 'User canceled', 'Refunded', 'Failed'].includes(previousPayment.status)) {
        booking.paymentStatus = 'Failed';
        booking.paymentUrl = null;
        await booking.save();
      } else {
        return res.status(409).json({ success: false, message: 'The current payment is still being processed. Please wait and check again.' });
      }
    }

    const purchaseOrderId = `${type}-${booking._id}-${crypto.randomUUID()}`;
    const returnUrl = `${frontendUrl}/payment/return?type=${encodeURIComponent(type)}&bookingId=${encodeURIComponent(booking._id)}`;
    const payment = await initiatePayment({
      amount: booking.totalAmount,
      orderId: purchaseOrderId,
      orderName: `${bookingType.label} booking`,
      customer: type === 'visit'
        ? { name: booking.name, email: booking.email, phone: booking.phone }
        : { name: booking.userName, email: booking.userEmail, phone: booking.userPhone },
      returnUrl,
      websiteUrl: frontendUrl
    });

    if (!payment.pidx || !payment.payment_url) {
      throw new Error('Khalti did not return a payment ID and checkout URL.');
    }

    booking.paymentPidx = payment.pidx;
    booking.purchaseOrderId = purchaseOrderId;
    booking.paymentUrl = payment.payment_url;
    booking.paymentStatus = 'Pending';
    await booking.save();

    return res.json({
      success: true,
      paymentUrl: payment.payment_url,
      pidx: payment.pidx
    });
  } catch (error) {
    console.error('Khalti payment initiation failed:', error.message);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode === 503
        ? error.message
        : 'Could not start Khalti checkout. Please try again.'
    });
  }
});

router.post('/payments/verify', async (req, res) => {
  try {
    const { type, pidx } = req.body;
    const bookingType = bookingTypes[type];

    if (!bookingType || typeof pidx !== 'string' || !pidx.trim()) {
      return res.status(400).json({ success: false, message: 'A valid booking type and Khalti payment ID are required.' });
    }

    const booking = await bookingType.Model.findOne({ paymentPidx: pidx });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Payment does not match a booking.' });
    }

    const payment = await lookupPayment(pidx);
    if (!paymentMatchesBooking(payment, booking)) {
      return res.status(400).json({ success: false, message: 'Payment amount or order did not match the booking.' });
    }

    if (payment.status !== 'Completed') {
      if (['Expired', 'User canceled', 'Refunded', 'Failed'].includes(payment.status) && booking.paymentStatus !== 'Paid') {
        booking.paymentStatus = 'Failed';
        booking.paymentUrl = null;
        await booking.save();
      }

      return res.status(200).json({
        success: false,
        paymentStatus: payment.status,
        message: 'Payment is not complete. You can retry checkout from this page.'
      });
    }

    await confirmBooking(type, booking);

    return res.json({
      success: true,
      paymentStatus: 'Paid',
      message: 'Payment verified and booking confirmed.'
    });
  } catch (error) {
    console.error('Khalti payment verification failed:', error.message);
    return res.status(error.statusCode || 502).json({
      success: false,
      message: error.statusCode === 503
        ? error.message
        : 'Could not verify the payment with Khalti. Please try again.'
    });
  }
});

module.exports = router;
