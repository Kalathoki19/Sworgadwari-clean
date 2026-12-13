import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import API_BASE_URL from '../api';

const Container = styled.div`
  padding: 100px 5% 60px;
  background: linear-gradient(135deg, #f5f0e8, #fff8f0);
  min-height: 100vh;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  color: #b8860b;
  margin-bottom: 1rem;
  font-size: 2rem;
`;

const SubTitle = styled.h2`
  color: #b8860b;
  margin-bottom: 1rem;
  font-size: 1.5rem;
  border-left: 4px solid #b8860b;
  padding-left: 1rem;
`;

const BookingCard = styled.div`
  background: ${props => props.type === 'hotel' ? '#e8f5e9' : '#fff3e0'};
  border-radius: 15px;
  padding: 1rem;
  margin-bottom: 1rem;
  border-left: 4px solid ${props => props.type === 'hotel' ? '#4caf50' : '#b8860b'};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateX(5px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
`;

const BookingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const Label = styled.span`
  font-weight: 600;
  color: #555;
  min-width: 120px;
`;

const Value = styled.span`
  color: #333;
  font-weight: ${props => props.bold ? 'bold' : 'normal'};
  color: ${props => props.highlight ? '#b8860b' : '#333'};
`;

const StatusBadge = styled.span`
  background: ${props => 
    props.status === 'Confirmed' ? '#4caf50' : 
    props.status === 'Pending' ? '#ff9800' : 
    props.status === 'Completed' ? '#2196f3' : '#f44336'
  };
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const EmailForm = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
`;

const EmailInput = styled.input`
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #b8860b;
  }
`;

const SearchButton = styled.button`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const BackButton = styled.button`
  background: #b8860b;
  color: white;
  border: none;
  border-radius: 50px;
  padding: 10px 20px;
  cursor: pointer;
  margin-bottom: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: #8b6912;
  }
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #999;
  background: #f9f9f9;
  border-radius: 15px;
`;

const StatsCard = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatBox = styled.div`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  padding: 1rem;
  border-radius: 15px;
  text-align: center;
  
  h3 {
    margin: 0;
    font-size: 1.8rem;
  }
  p {
    margin: 5px 0 0;
    font-size: 0.8rem;
    opacity: 0.9;
  }
`;

function UserDashboard() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [hotelBookings, setHotelBookings] = useState([]);
  const [pujaBookings, setPujaBookings] = useState([]);
  const [showBookings, setShowBookings] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    if (!email) {
      toast.error('कृपया आफ्नो ईमेल प्रविष्ट गर्नुहोस्');
      return;
    }
    
    setLoading(true);
    
    try {
      // ✅ Hotel bookings - Email filter सहित
      const hotelResponse = await axios.get(`${API_BASE_URL}/api/hotel-bookings`);
      const userHotelBookings = hotelResponse.data.data.filter(b => 
        b.email && b.email.toLowerCase() === email.toLowerCase()
      );
      setHotelBookings(userHotelBookings);
      
      // ✅ Puja bookings - Email filter सहित
      const pujaResponse = await axios.get(`${API_BASE_URL}/api/bookings`);
      const userPujaBookings = pujaResponse.data.data.filter(b => 
        b.email && b.email.toLowerCase() === email.toLowerCase()
      );
      setPujaBookings(userPujaBookings);
      
      setShowBookings(true);
      
      if (userHotelBookings.length === 0 && userPujaBookings.length === 0) {
        toast('कुनै बुकिङ भेटिएन');
      } else {
        toast.success(`${userHotelBookings.length} Hotel, ${userPujaBookings.length} Puja bookings found`);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('बुकिङ ल्याउन सकिएन');
    } finally {
      setLoading(false);
    }
  };

  const goToHome = () => {
    navigate('/');
  };

  const getHotelTotal = () => {
    return hotelBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  };

  const getPujaTotal = () => {
    return pujaBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  };

  return (
    <Container>
      <Toaster position="top-center" />
      <BackButton onClick={goToHome}>
        ← गृह पृष्ठमा फर्कनुहोस्
      </BackButton>
      
      <Title>📊 मेरो बुकिङ ड्यासबोर्ड</Title>
      
      <EmailForm>
        <EmailInput 
          type="email" 
          placeholder="आफ्नो ईमेल प्रविष्ट गर्नुहोस् (जस्तै: your@email.com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && fetchBookings()}
        />
        <SearchButton onClick={fetchBookings} disabled={loading}>
          {loading ? 'खोज्दै...' : 'मेरो बुकिङ हेर्नुहोस्'}
        </SearchButton>
      </EmailForm>
      
      {showBookings && (
        <>
          <StatsCard>
            <StatBox>
              <h3>{hotelBookings.length}</h3>
              <p>🏨 होटल बुकिङ</p>
            </StatBox>
            <StatBox>
              <h3>{pujaBookings.length}</h3>
              <p>🙏 पूजा बुकिङ</p>
            </StatBox>
            <StatBox>
              <h3>NPR {getHotelTotal() + getPujaTotal()}</h3>
              <p>💰 कुल खर्च</p>
            </StatBox>
          </StatsCard>
          
          {/* 🏨 ONLY HOTEL BOOKINGS for this email */}
          <Card>
            <SubTitle>🏨 होटल / आवास बुकिङहरू</SubTitle>
            {hotelBookings.length === 0 ? (
              <EmptyMessage>कुनै होटल बुकिङ छैन। 🏨</EmptyMessage>
            ) : (
              hotelBookings.map((booking, index) => (
                <BookingCard key={booking._id || index} type="hotel">
                  <BookingRow>
                    <Label>🏠 आवास:</Label>
                    <Value bold>{booking.accommodationType} - {booking.roomType}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>📅 चेक-इन:</Label>
                    <Value>{new Date(booking.checkInDate).toLocaleDateString()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>📅 चेक-आउट:</Label>
                    <Value>{new Date(booking.checkOutDate).toLocaleDateString()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>🌙 रातहरू:</Label>
                    <Value>{booking.numberOfNights} रात</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>👥 अतिथि:</Label>
                    <Value>{booking.numberOfGuests} जना</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>💰 जम्मा:</Label>
                    <Value highlight bold>NPR {booking.totalAmount?.toLocaleString()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>📌 स्थिति:</Label>
                    <StatusBadge status={booking.bookingStatus}>{booking.bookingStatus}</StatusBadge>
                  </BookingRow>
                </BookingCard>
              ))
            )}
          </Card>
          
          {/* 🙏 ONLY PUJA BOOKINGS for this email */}
          <Card>
            <SubTitle>🙏 पूजा बुकिङहरू</SubTitle>
            {pujaBookings.length === 0 ? (
              <EmptyMessage>कुनै पूजा बुकिङ छैन। 🙏</EmptyMessage>
            ) : (
              pujaBookings.map((booking, index) => (
                <BookingCard key={booking._id || index} type="puja">
                  <BookingRow>
                    <Label>📅 मिति:</Label>
                    <Value>{new Date(booking.date).toLocaleDateString()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>⏰ समय:</Label>
                    <Value>{booking.time || 'N/A'}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>🔱 पूजा प्रकार:</Label>
                    <Value bold>{booking.poojaType?.toUpperCase()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>👥 व्यक्ति संख्या:</Label>
                    <Value>{booking.numberOfPeople} जना</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>💰 जम्मा:</Label>
                    <Value highlight bold>NPR {booking.totalAmount?.toLocaleString()}</Value>
                  </BookingRow>
                  <BookingRow>
                    <Label>📌 स्थिति:</Label>
                    <StatusBadge status={booking.bookingStatus || 'Confirmed'}>{booking.bookingStatus || 'Confirmed'}</StatusBadge>
                  </BookingRow>
                </BookingCard>
              ))
            )}
          </Card>
        </>
      )}
    </Container>
  );
}

export default UserDashboard;