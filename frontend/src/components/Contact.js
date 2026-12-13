
import React from 'react';

function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 5%', background: '#2c2418', color: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#ffd700', marginBottom: '2rem' }}>
          Visit & Contact Us
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '15px' }}>
            <h3> Address</h3>
            <p>Sworgadwari Temple<br />Pyuthan District<br />Lumbini Province, Nepal</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '15px' }}>
            <h3> Contact Info</h3>
            <p>+977 986-1234567<br />+977 984-7654321<br />info@sworgadwari.org</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '15px' }}>
            <h3> Temple Hours</h3>
            <p>Open Daily: 4:00 AM - 8:00 PM<br />Morning Aarti: 6:00 AM<br />Evening Aarti: 6:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
