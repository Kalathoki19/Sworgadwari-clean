import React from 'react';
import { Link } from 'react-router-dom';

function PaymentFailed() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ color: '#f44336' }}>❌ भुक्तानी असफल भयो</h1>
      <p>कृपया पुनः प्रयास गर्नुहोस्।</p>
      <Link to="/" style={{ color: '#b8860b' }}>गृहपृष्ठमा फर्कनुहोस्</Link>
    </div>
  );
}

export default PaymentFailed;