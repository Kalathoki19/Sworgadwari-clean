// const nodemailer = require('nodemailer');

// // Email transporter
// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS
//   }
// });

// // Verify email configuration
// transporter.verify((error, success) => {
//   if (error) {
//     console.log(' Email configuration error:', error);
//   } else {
//     console.log(' Email service ready');
//   }
// });

// //  Send Puja Booking Confirmation Email
// const sendPujaBookingEmail = async (booking) => {
//   const mailOptions = {
//     from: `"🔱 Sworgadwari Temple" <${process.env.EMAIL_USER}>`,
//     to: booking.email,
//     subject: '🙏 Puja Booking Confirmation - Sworgadwari Temple',
//     html: `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <title>Booking Confirmation</title>
//       </head>
//       <body style="font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background: #f5f0e8;">
//         <div style="max-width: 550px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
          
//           <!-- Header -->
//           <div style="background: linear-gradient(135deg, #b8860b, #ffd700); padding: 30px 20px; text-align: center;">
//             <div style="font-size: 50px;">🔱</div>
//             <h1 style="color: white; margin: 10px 0 5px; font-size: 28px;">श्री स्वर्गद्वारी धाम</h1>
//             <p style="color: #fff8f0; margin: 0;">Sworgadwari Temple, Pyuthan, Nepal</p>
//           </div>
          
//           <!-- Content -->
//           <div style="padding: 30px 25px;">
//             <div style="text-align: center; margin-bottom: 20px;">
//               <div style="background: #4caf50; color: white; padding: 8px 20px; border-radius: 50px; display: inline-block; font-size: 14px;">
//                  BOOKING CONFIRMED
//               </div>
//             </div>
            
//             <h2 style="color: #b8860b; text-align: center; margin: 0 0 10px;">🙏 Namaste ${booking.name}!</h2>
//             <p style="color: #555; text-align: center; margin-bottom: 25px;">Your puja booking has been successfully confirmed.</p>
            
//             <!-- Booking Details -->
//             <div style="background: #f9f5f0; border-radius: 15px; padding: 20px; margin-bottom: 25px; border-left: 4px solid #ffd700;">
//               <h3 style="color: #b8860b; margin: 0 0 15px;"> Booking Details</h3>
//               <table style="width: 100%; border-collapse: collapse;">
//                 <tr><td style="padding: 8px 0; color: #666;"> Booking ID</td><td style="padding: 8px 0; text-align: right; font-weight: bold; color: #b8860b;">${booking._id?.slice(-8)}</td></tr>
//                 <tr><td style="padding: 8px 0; color: #666;"> Date</td><td style="padding: 8px 0; text-align: right;">${new Date(booking.date).toLocaleDateString()}</td></tr>
//                 <tr><td style="padding: 8px 0; color: #666;"> Time</td><td style="padding: 8px 0; text-align: right;">${booking.time}</td></tr>
//                 <tr><td style="padding: 8px 0; color: #666;"> Pooja Type</td><td style="padding: 8px 0; text-align: right; text-transform: capitalize;">${booking.poojaType}</td></tr>
//                 <tr><td style="padding: 8px 0; color: #666;"> Devotees</td><td style="padding: 8px 0; text-align: right;">${booking.numberOfPeople}</td></tr>
//                 <tr><td style="padding: 8px 0; color: #666;"> Total Amount</td><td style="padding: 8px 0; text-align: right; font-weight: bold; color: #b8860b;">NPR ${booking.totalAmount}</td></tr>
//               </table>
//             </div>
            
//             <!-- Instructions -->
//             <div style="background: #e8f5e9; border-radius: 15px; padding: 20px; margin-bottom: 25px;">
//               <h3 style="color: #2e7d32; margin: 0 0 10px;"> Important Instructions</h3>
//               <ul style="margin: 0; padding-left: 20px; color: #555;">
//                 <li>Please arrive 30 minutes before scheduled time</li>
//                 <li>Wear modest and comfortable clothing</li>
//                 <li>Carry your ID proof for verification</li>
//               </ul>
//             </div>
            
//             <!-- Contact -->
//             <div style="background: #fff3e0; border-radius: 15px; padding: 20px; text-align: center;">
//               <p style="margin: 0 0 5px;">📞 For queries: <strong>+977-9841889540</strong></p>
//               <p style="margin: 0;">📧 Email: <strong>sworgadwari@gmail.com</strong></p>
//             </div>
//           </div>
          
//           <!-- Footer -->
//           <div style="background: #b8860b; padding: 20px; text-align: center;">
//             <p style="color: white; margin: 0;">🙏 May Lord Shiva bless you! </p>
//           </div>
//         </div>
//       </body>
//       </html>
//     `
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     console.log(` Email sent to: ${booking.email}`);
//     return true;
//   } catch (error) {
//     console.error(' Email failed:', error.message);
//     return false;
//   }
// };

// //  Send Hotel Booking Confirmation Email
// const sendHotelBookingEmail = async (booking) => {
//   const mailOptions = {
//     from: `" Sworgadwari Temple" <${process.env.EMAIL_USER}>`,
//     to: booking.email,
//     subject: ' Hotel Booking Confirmation - Sworgadwari Temple',
//     html: `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <title>Hotel Booking Confirmation</title>
//       </head>
//       <body style="font-family: Arial, sans-serif; background: #f5f0e8;">
//         <div style="max-width: 550px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden;">
//           <div style="background: linear-gradient(135deg, #2e7d32, #4caf50); padding: 30px; text-align: center;">
//             <h1 style="color: white; margin: 0;"> स्वर्गद्वारी धाम</h1>
//             <p style="color: #e8f5e9;">Hotel Booking Confirmation</p>
//           </div>
          
//           <div style="padding: 30px;">
//             <h2>🙏 Namaste ${booking.guestName}!</h2>
//             <p>Your hotel booking has been confirmed.</p>
            
//             <div style="background: #f9f5f0; padding: 15px; border-radius: 10px;">
//               <p><strong> Accommodation:</strong> ${booking.accommodationType} - ${booking.roomType}</p>
//               <p><strong> Check-in:</strong> ${new Date(booking.checkInDate).toLocaleDateString()}</p>
//               <p><strong> Check-out:</strong> ${new Date(booking.checkOutDate).toLocaleDateString()}</p>
//               <p><strong> Nights:</strong> ${booking.numberOfNights}</p>
//               <p><strong> Total:</strong> NPR ${booking.totalAmount}</p>
//             </div>
            
//             <div style="background: #fff3e0; padding: 15px; border-radius: 10px; margin-top: 20px;">
//               <p>📞 Contact: +977-9841889540</p>
//             </div>
//           </div>
//         </div>
//       </body>
//       </html>
//     `
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     console.log(` Hotel email sent to: ${booking.email}`);
//     return true;
//   } catch (error) {
//     console.error(' Hotel email failed:', error.message);
//     return false;
//   }
// };

// module.exports = { sendPujaBookingEmail, sendHotelBookingEmail };

const nodemailer = require('nodemailer');

// =====================================================
// EMAIL TRANSPORTER - OPTIONAL
// =====================================================

let transporter = null;

if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  // Verify email configuration
  transporter.verify((error) => {
    if (error) {
      console.log(' Email service unavailable:', error.message);
    } else {
      console.log(' Email service ready');
    }
  });
} else {
  console.log(' Email credentials not configured. Email feature disabled.');
}


// =====================================================
// SEND PUJA BOOKING CONFIRMATION EMAIL
// =====================================================

const sendPujaBookingEmail = async (booking) => {

  // If email is not configured, skip email
  if (!transporter) {
    console.log(' Email skipped: Email service is not configured.');
    return true;
  }

  const mailOptions = {
    from: `"🔱 Sworgadwari Temple" <${process.env.EMAIL_USER}>`,
    to: booking.email,
    subject: '🙏 Puja Booking Confirmation - Sworgadwari Temple',

    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Confirmation</title>
      </head>

      <body style="font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background: #f5f0e8;">

        <div style="max-width: 550px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">

          <!-- Header -->
          <div style="background: linear-gradient(135deg, #b8860b, #ffd700); padding: 30px 20px; text-align: center;">

            <div style="font-size: 50px;">🔱</div>

            <h1 style="color: white; margin: 10px 0 5px; font-size: 28px;">
              श्री स्वर्गद्वारी धाम
            </h1>

            <p style="color: #fff8f0; margin: 0;">
              Sworgadwari Temple, Pyuthan, Nepal
            </p>

          </div>


          <!-- Content -->
          <div style="padding: 30px 25px;">

            <div style="text-align: center; margin-bottom: 20px;">

              <div style="background: #4caf50; color: white; padding: 8px 20px; border-radius: 50px; display: inline-block; font-size: 14px;">
                BOOKING CONFIRMED
              </div>

            </div>


            <h2 style="color: #b8860b; text-align: center; margin: 0 0 10px;">
              🙏 Namaste ${booking.name}!
            </h2>

            <p style="color: #555; text-align: center; margin-bottom: 25px;">
              Your puja booking has been successfully confirmed.
            </p>


            <!-- Booking Details -->
            <div style="background: #f9f5f0; border-radius: 15px; padding: 20px; margin-bottom: 25px; border-left: 4px solid #ffd700;">

              <h3 style="color: #b8860b; margin: 0 0 15px;">
                Booking Details
              </h3>

              <table style="width: 100%; border-collapse: collapse;">

                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Booking ID
                  </td>

                  <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #b8860b;">
                    ${booking._id?.slice(-8)}
                  </td>
                </tr>


                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Date
                  </td>

                  <td style="padding: 8px 0; text-align: right;">
                    ${new Date(booking.date).toLocaleDateString()}
                  </td>
                </tr>


                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Time
                  </td>

                  <td style="padding: 8px 0; text-align: right;">
                    ${booking.time}
                  </td>
                </tr>


                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Pooja Type
                  </td>

                  <td style="padding: 8px 0; text-align: right; text-transform: capitalize;">
                    ${booking.poojaType}
                  </td>
                </tr>


                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Devotees
                  </td>

                  <td style="padding: 8px 0; text-align: right;">
                    ${booking.numberOfPeople}
                  </td>
                </tr>


                <tr>
                  <td style="padding: 8px 0; color: #666;">
                    Total Amount
                  </td>

                  <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #b8860b;">
                    NPR ${booking.totalAmount}
                  </td>
                </tr>

              </table>

            </div>


            <!-- Instructions -->
            <div style="background: #e8f5e9; border-radius: 15px; padding: 20px; margin-bottom: 25px;">

              <h3 style="color: #2e7d32; margin: 0 0 10px;">
                Important Instructions
              </h3>

              <ul style="margin: 0; padding-left: 20px; color: #555;">

                <li>
                  Please arrive 30 minutes before scheduled time
                </li>

                <li>
                  Wear modest and comfortable clothing
                </li>

                <li>
                  Carry your ID proof for verification
                </li>

              </ul>

            </div>


            <!-- Contact -->
            <div style="background: #fff3e0; border-radius: 15px; padding: 20px; text-align: center;">

              <p style="margin: 0 0 5px;">
                📞 For queries:
                <strong>+977-9841889540</strong>
              </p>

              <p style="margin: 0;">
                📧 Email:
                <strong>sworgadwari@gmail.com</strong>
              </p>

            </div>

          </div>


          <!-- Footer -->
          <div style="background: #b8860b; padding: 20px; text-align: center;">

            <p style="color: white; margin: 0;">
              🙏 May Lord Shiva bless you!
            </p>

          </div>

        </div>

      </body>
      </html>
    `
  };


  try {

    await transporter.sendMail(mailOptions);

    console.log(` Email sent to: ${booking.email}`);

    return true;

  } catch (error) {

    console.error(' Email failed:', error.message);

    return false;

  }
};


// =====================================================
// SEND HOTEL BOOKING CONFIRMATION EMAIL
// =====================================================

const sendHotelBookingEmail = async (booking) => {

  // If email is not configured, skip email
  if (!transporter) {
    console.log(' Email skipped: Email service is not configured.');
    return true;
  }

  const mailOptions = {

    from: `"🔱 Sworgadwari Temple" <${process.env.EMAIL_USER}>`,

    to: booking.email,

    subject: '🏨 Hotel Booking Confirmation - Sworgadwari Temple',

    html: `
      <!DOCTYPE html>

      <html>

      <head>

        <meta charset="UTF-8">

        <title>Hotel Booking Confirmation</title>

      </head>


      <body style="font-family: Arial, sans-serif; background: #f5f0e8;">

        <div style="max-width: 550px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden;">

          <!-- Header -->

          <div style="background: linear-gradient(135deg, #2e7d32, #4caf50); padding: 30px; text-align: center;">

            <h1 style="color: white; margin: 0;">
              स्वर्गद्वारी धाम
            </h1>

            <p style="color: #e8f5e9;">
              Hotel Booking Confirmation
            </p>

          </div>


          <!-- Content -->

          <div style="padding: 30px;">

            <h2>
              🙏 Namaste ${booking.guestName}!
            </h2>

            <p>
              Your hotel booking has been confirmed.
            </p>


            <!-- Booking Details -->

            <div style="background: #f9f5f0; padding: 15px; border-radius: 10px;">

              <p>
                <strong>🏨 Accommodation:</strong>
                ${booking.accommodationType} - ${booking.roomType}
              </p>

              <p>
                <strong>📅 Check-in:</strong>
                ${new Date(booking.checkInDate).toLocaleDateString()}
              </p>

              <p>
                <strong>📅 Check-out:</strong>
                ${new Date(booking.checkOutDate).toLocaleDateString()}
              </p>

              <p>
                <strong>🌙 Nights:</strong>
                ${booking.numberOfNights}
              </p>

              <p>
                <strong>💰 Total:</strong>
                NPR ${booking.totalAmount}
              </p>

            </div>


            <!-- Contact -->

            <div style="background: #fff3e0; padding: 15px; border-radius: 10px; margin-top: 20px;">

              <p>
                📞 Contact:
                +977-9841889540
              </p>

            </div>

          </div>

        </div>

      </body>

      </html>
    `
  };


  try {

    await transporter.sendMail(mailOptions);

    console.log(` Hotel email sent to: ${booking.email}`);

    return true;

  } catch (error) {

    console.error(' Hotel email failed:', error.message);

    return false;

  }
};


// =====================================================
// EXPORT FUNCTIONS
// =====================================================

module.exports = {
  sendPujaBookingEmail,
  sendHotelBookingEmail
};