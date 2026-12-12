
require('dotenv').config();
const nodemailer = require('nodemailer');



async function sendSMS(phoneNumber, message) {
 
  
  const emailToSMS = `${phoneNumber}@sms.ntc.net.np`; // For NTC
  
  // Configure email transporter (using your Gmail)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'user22@gmail.com',
      pass: 'user22@1' // Gmail app password
    }
  });
  
  try {
    await transporter.sendMail({
      from: 'user22@gmail.com',
      to: emailToSMS,
      subject: 'Sworgadwari Temple Booking',
      text: message
    });
    console.log(' SMS sent via email gateway');
    return true;
  } catch (error) {
    console.error(' SMS failed:', error.message);
    return false;
  }
}

async function sendAdminNotification(booking) {
  const message = `🔔 NEW BOOKING! ${booking.name} booked ${booking.poojaType} pooja on ${booking.date}. Amount: NPR ${booking.totalAmount}`;
  console.log('\n📱 SMS to Admin:');
  console.log(message);
  return await sendSMS(process.env.ADMIN_PHONE, message);
}

async function sendCustomerConfirmation(booking) {
  const message = ` Namaste ${booking.name}! Your booking at Sworgadwari Temple is confirmed for ${booking.date} at ${booking.time}. Total: NPR ${booking.totalAmount}`;
  console.log('\n SMS to Customer:');
  console.log(message);
  return await sendSMS(booking.phone, message);
}

module.exports = { sendAdminNotification, sendCustomerConfirmation };
