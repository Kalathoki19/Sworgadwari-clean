import React from 'react';
import { Link } from 'react-router-dom';

function PaymentSuccess() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ color: '#4caf50' }}>✅ भुक्तानी सफल भयो!</h1>
      <p>तपाईंको प्रसाद बुकिङ पुष्टि भएको छ।</p>
      <Link to="/" style={{ color: '#b8860b' }}>गृहपृष्ठमा फर्कनुहोस्</Link>
    </div>
  );
}

export default PaymentSuccess;