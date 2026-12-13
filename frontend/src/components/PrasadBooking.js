import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import API_BASE_URL from '../api';

const PrasadContainer = styled.section`
  padding: 60px 5%;
  background: linear-gradient(135deg, #fff8f0, #ffe8d6);
`;

const PrasadCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const PrasadItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  
  .item-name {
    font-weight: 600;
    color: #333;
  }
  
  .item-price {
    color: #b8860b;
    font-weight: bold;
  }
  
  button {
    background: #b8860b;
    color: white;
    border: none;
    padding: 5px 15px;
    border-radius: 20px;
    cursor: pointer;
    
    &:hover {
      background: #8b6912;
    }
  }
`;

const Total = styled.div`
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 2px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.2rem;
  font-weight: bold;
  flex-wrap: wrap;
  gap: 1rem;
  
  .total-price {
    color: #b8860b;
  }
`;

const UserInfo = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f9f5f0;
  border-radius: 15px;
  
  input {
    width: 100%;
    padding: 10px;
    margin: 8px 0;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: #b8860b;
    }
  }
  
  label {
    font-weight: 600;
    color: #333;
    display: block;
    margin-top: 10px;
  }
`;

const PrasadList = [
  { id: 1, name: "Special Laddu Prasad", price: 101, emoji: "🍪" },
  { id: 2, name: "Paan & Supari", price: 51, emoji: "🥥" },
  { id: 3, name: "Puja Thali Set", price: 251, emoji: "🪔" },
  { id: 4, name: "Rudraksha Mala", price: 501, emoji: "📿" },
  { id: 5, name: "Holy Cloth (Vastra)", price: 151, emoji: "🧣" },
  { id: 6, name: "Chandan & Kumkum", price: 81, emoji: "🎨" }
];

function PrasadBooking() {
  const [cart, setCart] = useState([]);
  const [userInfo, setUserInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [pendingBookingId, setPendingBookingId] = useState(null);

  const addToCart = (item) => {
    setCart([...cart, item]);
    toast.success(`${item.name} added to cart!`);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    toast.error('Item removed');
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  const handleUserChange = (e) => {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value
    });
  };

  const saveToDatabase = async () => {
    if (!userInfo.name || !userInfo.email || !userInfo.phone) {
      toast.error('Please fill all user details');
      return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(userInfo.email)) {
      toast.error('Please enter valid email');
      return false;
    }

    if (!/^[0-9]{10}$/.test(userInfo.phone.replace(/[^0-9]/g, ''))) {
      toast.error('Please enter valid phone number');
      return false;
    }

    setLoading(true);

    try {
      // १. बुकिङ सिर्जना गर्नुहोस् (यदि पहिले नै छैन भने)
      let bookingId = pendingBookingId;
      if (!bookingId) {
        const response = await axios.post(`${API_BASE_URL}/api/prasad-booking`, {
          userEmail: userInfo.email,
          userName: userInfo.name,
          userPhone: userInfo.phone,
          items: cart,
          totalAmount: getTotal(),
        });
        bookingId = response.data.data?._id;
        if (!response.data.success || !bookingId) {
          throw new Error(response.data.message || 'Could not create your prasad booking.');
        }
        setPendingBookingId(bookingId);
      }

      // २. Khalti भुक्तानी सुरु गर्नुहोस्
      const paymentResponse = await axios.post(`${API_BASE_URL}/api/khalti/initiate`, {
        amount: getTotal() * 100, // ⚠️ पैसामा (NPR × 100)
        purchase_order_id: bookingId,
        purchase_order_name: `Prasad Booking ${bookingId}`,
        return_url: `${window.location.origin}/payment/callback`,
        website_url: window.location.origin,
      });

      if (!paymentResponse.data.payment_url) {
        throw new Error('Could not start Khalti payment.');
      }

      window.location.assign(paymentResponse.data.payment_url);
      return true;
    } catch (error) {
      console.error('Prasad booking/payment error:', error);
      const msg =
        error.response?.data?.error ||
        error.response?.data?.details?.detail ||
        error.message ||
        'Could not start payment.';
      toast.error(msg);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const checkout = async () => {
    if (cart.length === 0) {
      toast.error('Please add items to cart');
      return;
    }

    await saveToDatabase();
  };

  return (
    <PrasadContainer>
      <Toaster position="top-center" />
      <PrasadCard
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ textAlign: 'center', color: '#b8860b', marginBottom: '1rem' }}>
          🙏 Digital Prasad Booking
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          Order prasad items online for your visit
        </p>

        {/* User Information Form */}
        <UserInfo>
          <h4 style={{ margin: '0 0 15px 0', color: '#b8860b' }}>📋 Your Information</h4>
          <label>Full Name *</label>
          <input
            type="text"
            name="name"
            value={userInfo.name}
            onChange={handleUserChange}
            placeholder="Enter your full name"
            required
          />
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={userInfo.email}
            onChange={handleUserChange}
            placeholder="your@email.com"
            required
          />
          <label>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={userInfo.phone}
            onChange={handleUserChange}
            placeholder="98XXXXXXXX"
            required
          />
        </UserInfo>

        {/* Prasad Items */}
        <div>
          {PrasadList.map(item => (
            <PrasadItem key={item.id}>
              <div>
                <span className="item-name">{item.emoji} {item.name}</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span className="item-price">NPR {item.price}</span>
                <button onClick={() => addToCart(item)}>Add</button>
              </div>
            </PrasadItem>
          ))}
        </div>

        {/* Cart Items */}
        {cart.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ color: '#b8860b' }}>🛒 Your Cart:</h4>
            {cart.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '5px 0',
                borderBottom: '1px dashed #eee'
              }}>
                <span>{item.emoji} {item.name}</span>
                <div>
                  <span style={{ marginRight: '10px' }}>NPR {item.price}</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    style={{
                      background: '#ff4444',
                      padding: '2px 8px',
                      fontSize: '12px'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Total and Checkout */}
        {cart.length > 0 && (
          <Total>
            <span>Total Items: {cart.length}</span>
            <span className="total-price">Total: NPR {getTotal()}</span>
            <button
              onClick={checkout}
              disabled={loading}
              style={{
                background: loading ? '#ccc' : '#4caf50',
                color: 'white',
                border: 'none',
                padding: '10px 30px',
                borderRadius: '25px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Connecting to Khalti...' : pendingBookingId ? 'Retry Payment' : 'Continue to Khalti Payment'}
            </button>
          </Total>
        )}

        <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', marginTop: '20px' }}>
          Your prasad will be ready for pickup at the temple counter
        </p>
      </PrasadCard>
    </PrasadContainer>
  );
}

export default PrasadBooking;