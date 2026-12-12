
const nodemailer = require('nodemailer');

// Email configuration using Gmail (Free)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_EMAIL@gmail.com', // Your Gmail
    pass: 'YOUR_APP_PASSWORD' // Gmail App Password (not your regular password)
  }
});

// Send email to admin when new booking arrives
async function sendAdminNotification(booking) {
  const mailOptions = {
    from: 'YOUR_EMAIL@gmail.com',
    to: 'YOUR_EMAIL@gmail.com', // Your email where you want notifications
    subject: '🔔 NEW BOOKING - Sworgadwari Temple',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #b8860b; color: white; padding: 10px; text-align: center; }
          .content { background: #f5f5f5; padding: 20px; }
          .booking-details { background: white; padding: 15px; margin: 10px 0; }
          .detail-row { margin: 5px 0; }
          .label { font-weight: bold; color: #b8860b; }
          .footer { text-align: center; margin-top: 20px; color: #666; }
          .button { background: #b8860b; color: white; padding: 10px 20px; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2> Sworgadwari Temple</h2>
            <h3>New Booking Received!</h3>
          </div>
          <div class="content">
            <div class="booking-details">
              <h3> Booking Details:</h3>
              <div class="detail-row"><span class="label"> Name:</span> ${booking.name}</div>
              <div class="detail-row"><span class="label"> Email:</span> ${booking.email}</div>
              <div class="detail-row"><span class="label"> Phone:</span> ${booking.phone}</div>
              <div class="detail-row"><span class="label"> Date:</span> ${booking.date}</div>
              <div class="detail-row"><span class="label"> Time:</span> ${booking.time}</div>
              <div class="detail-row"><span class="label"> People:</span> ${booking.numberOfPeople}</div>
              <div class="detail-row"><span class="label"> Pooja Type:</span> ${booking.poojaType?.toUpperCase() || 'Regular'}</div>
              <div class="detail-row"><span class="label"> Accommodation:</span> ${booking.accommodation === 'yes' ? '✅ Required' : '❌ Not Required'}</div>
              <div class="detail-row"><span class="label"> Total Amount:</span> <strong>NPR ${booking.totalAmount}</strong></div>
              <div class="detail-row"><span class="label"> Special Request:</span> ${booking.specialRequests || 'None'}</div>
            </div>
            <div style="text-align: center; margin-top: 20px;">
              <a href="http://localhost:3000/admin" style="background: #b8860b; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
                View Admin Panel
              </a>
            </div>
          </div>
          <div class="footer">
            <p> May Lord Shiva bless you!</p>
            <p>This is an automated notification from Sworgadwari Temple Booking System</p>
          </div>
        </div>
      </body>
      </html>
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log(' Admin notification email sent');
    return true;
  } catch (error) {
    console.error(' Email failed:', error.message);
    return false;
  }
}

// Send confirmation email to customer
async function sendCustomerConfirmation(booking) {
  const mailOptions = {
    from: 'YOUR_EMAIL@gmail.com',
    to: booking.email,
    subject: ' Booking Confirmed - Sworgadwari Temple',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #b8860b; color: white; padding: 10px; text-align: center; }
          .content { background: #f5f5f5; padding: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2> Sworgadwari Temple</h2>
            <h3>Booking Confirmation</h3>
          </div>
          <div class="content">
            <p>Dear <strong>${booking.name}</strong>,</p>
            <p> <strong>Namaste!</strong> Your booking has been successfully confirmed.</p>
            
            <div style="background: white; padding: 15px; margin: 15px 0;">
              <h3> Booking Details:</h3>
              <p><strong>Date:</strong> ${booking.date}</p>
              <p> <strong>Time:</strong> ${booking.time}</p>
              <p> <strong>Number of People:</strong> ${booking.numberOfPeople}</p>
              <p> <strong>Pooja Type:</strong> ${booking.poojaType?.toUpperCase()}</p>
              <p> <strong>Total Amount:</strong> NPR ${booking.totalAmount}</p>
            </div>
            
            <div>
              <h3> Important Information:</h3>
              <p> Temple Open: 4:00 AM - 8:00 PM</p>
              <p> Morning Aarti: 6:00 AM</p>
              <p> Evening Aarti: 6:00 PM</p>
              <p> Dress Code: Modest clothing recommended</p>
            </div>
            
            <div style="background: #ffe8d6; padding: 10px; margin-top: 15px;">
              <p> <strong>For assistance:</strong> +977 986-1234567</p>
              <p> <strong>Email:</strong> info@sworgadwari.org</p>
            </div>
            
            <p style="margin-top: 20px;"> May Lord Shiva bless you with peace and prosperity!</p>
            <p> <strong>Sworgadwari Temple Management</strong></p>
          </div>
          <div class="footer">
            <p>This is an automated confirmation email.</p>
          </div>
        </div>
      </html>
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log(' Customer confirmation email sent');
    return true;
  } catch (error) {
    console.error(' Customer email failed:', error.message);
    return false;
  }
}

module.exports = { sendAdminNotification, sendCustomerConfirmation };
