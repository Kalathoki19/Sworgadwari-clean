import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import API_BASE_URL from '../api';
import toast, { Toaster } from 'react-hot-toast';

// Country codes data
const countryCodes = [
  { code: '+977', country: 'Nepal', flag: '🇳🇵', pattern: '98XXXXXXXX', example: '9812345678' },
  { code: '+91', country: 'India', flag: '🇮🇳', pattern: 'XXXXXXXXXX', example: '9876543210' },
  { code: '+1', country: 'USA/Canada', flag: '🇺🇸', pattern: 'XXXXXXXXXX', example: '1234567890' },
  { code: '+44', country: 'UK', flag: '🇬🇧', pattern: 'XXXXXXXXXX', example: '7123456789' },
  { code: '+61', country: 'Australia', flag: '🇦🇺', pattern: 'XXXXXXXXXX', example: '412345678' },
  { code: '+86', country: 'China', flag: '🇨🇳', pattern: 'XXXXXXXXXXX', example: '13812345678' },
  { code: '+81', country: 'Japan', flag: '🇯🇵', pattern: 'XXXXXXXXXXX', example: '9012345678' },
  { code: '+49', country: 'Germany', flag: '🇩🇪', pattern: 'XXXXXXXXXX', example: '15123456789' },
  { code: '+33', country: 'France', flag: '🇫🇷', pattern: 'XXXXXXXXXX', example: '612345678' },
  { code: '+39', country: 'Italy', flag: '🇮🇹', pattern: 'XXXXXXXXXX', example: '3123456789' },
  { code: '+34', country: 'Spain', flag: '🇪🇸', pattern: 'XXXXXXXXX', example: '612345678' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷', pattern: 'XXXXXXXXXXX', example: '11987654321' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽', pattern: 'XXXXXXXXXX', example: '5512345678' },
  { code: '+7', country: 'Russia', flag: '🇷🇺', pattern: 'XXXXXXXXXX', example: '9123456789' },
  { code: '+82', country: 'Korea', flag: '🇰🇷', pattern: 'XXXXXXXXXX', example: '1012345678' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭', pattern: 'XXXXXXXXX', example: '812345678' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾', pattern: 'XXXXXXXXX', example: '123456789' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬', pattern: 'XXXXXXXX', example: '91234567' },
  { code: '+971', country: 'UAE', flag: '🇦🇪', pattern: 'XXXXXXXXX', example: '501234567' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', pattern: 'XXXXXXXXX', example: '512345678' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰', pattern: 'XXXXXXXXX', example: '712345678' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰', pattern: 'XXXXXXXXXX', example: '3123456789' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩', pattern: 'XXXXXXXXXX', example: '1712345678' },
  { code: '+47', country: 'Norway', flag: '🇳🇴', pattern: 'XXXXXXXX', example: '41234567' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪', pattern: 'XXXXXXXXX', example: '701234567' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰', pattern: 'XXXXXXXX', example: '40123456' },
  { code: '+358', country: 'Finland', flag: '🇫🇮', pattern: 'XXXXXXXXX', example: '401234567' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱', pattern: 'XXXXXXXXX', example: '612345678' },
  { code: '+32', country: 'Belgium', flag: '🇧🇪', pattern: 'XXXXXXXXX', example: '471234567' },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭', pattern: 'XXXXXXXXX', example: '781234567' },
  { code: '+43', country: 'Austria', flag: '🇦🇹', pattern: 'XXXXXXXXX', example: '6641234567' },
  { code: '+48', country: 'Poland', flag: '🇵🇱', pattern: 'XXXXXXXXX', example: '501234567' },
  { code: '+420', country: 'Czech Republic', flag: '🇨🇿', pattern: 'XXXXXXXXX', example: '601123456' },
  { code: '+36', country: 'Hungary', flag: '🇭🇺', pattern: 'XXXXXXXXX', example: '201234567' },
  { code: '+40', country: 'Romania', flag: '🇷🇴', pattern: 'XXXXXXXXX', example: '712345678' },
  { code: '+30', country: 'Greece', flag: '🇬🇷', pattern: 'XXXXXXXXX', example: '6912345678' },
  { code: '+90', country: 'Turkey', flag: '🇹🇷', pattern: 'XXXXXXXXXX', example: '5012345678' },
  { code: '+98', country: 'Iran', flag: '🇮🇷', pattern: 'XXXXXXXXXX', example: '9123456789' },
  { code: '+54', country: 'Argentina', flag: '🇦🇷', pattern: 'XXXXXXXXX', example: '91123456789' },
  { code: '+56', country: 'Chile', flag: '🇨🇱', pattern: 'XXXXXXXX', example: '912345678' },
  { code: '+57', country: 'Colombia', flag: '🇨🇴', pattern: 'XXXXXXXXX', example: '3012345678' },
  { code: '+51', country: 'Peru', flag: '🇵🇪', pattern: 'XXXXXXXXX', example: '912345678' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦', pattern: 'XXXXXXXXX', example: '712345678' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬', pattern: 'XXXXXXXXXX', example: '1012345678' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬', pattern: 'XXXXXXXXXX', example: '7012345678' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪', pattern: 'XXXXXXXXX', example: '712345678' },
  { code: '+233', country: 'Ghana', flag: '🇬🇭', pattern: 'XXXXXXXXX', example: '201234567' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩', pattern: 'XXXXXXXXXX', example: '8123456789' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭', pattern: 'XXXXXXXXXX', example: '9123456789' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳', pattern: 'XXXXXXXXXX', example: '901234567' }
];

const BookingContainer = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #f5f0e8, #fff8f0);
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 2.5rem;
  color: #b8860b;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
`;

const Form = styled.form`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  
  .required {
    color: #ff0000;
  }
`;

const PhoneGroup = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 1rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const CountrySelect = styled.select`
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid ${props => props.error ? '#ff0000' : '#e0e0e0'};
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border: 2px solid ${props => props.error ? '#ff0000' : '#e0e0e0'};
  border-radius: 10px;
  font-size: 1rem;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  min-height: 100px;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  padding: 15px;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const PriceDisplay = styled(motion.div)`
  background: linear-gradient(135deg, #ffe8d6, #fff0e0);
  padding: 1rem;
  border-radius: 10px;
  margin: 1rem 0;
  text-align: center;
  
  h3 {
    color: #b8860b;
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #666;
    font-size: 0.9rem;
  }
`;

const ErrorMessage = styled(motion.span)`
  color: #ff0000;
  font-size: 0.8rem;
  display: block;
  margin-top: 0.25rem;
`;

const ProgressBar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #b8860b, #ffd700);
  transform-origin: 0%;
  z-index: 1000;
`;

const ConfirmationCard = styled(motion.div)`
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
  padding: 1rem;
  border-radius: 10px;
  margin-top: 1rem;
  text-align: center;
  
  p {
    color: #2e7d32;
    margin: 0;
  }
`;

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+977',
    phoneNumber: '',
    date: '',
    time: '',
    numberOfPeople: 1,
    poojaType: 'regular',
    accommodation: 'no',
    specialRequests: ''
  });
  
  const [errors, setErrors] = useState({});
  const [, setLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const calculatePrice = () => {
    let total = 0;
    
    if (formData.poojaType === 'regular') total = 500;
    else if (formData.poojaType === 'vip') total = 2500;
    else if (formData.poojaType === 'premium') total = 5500;
    else if (formData.poojaType === 'elite') total = 11000;
    
    if (formData.numberOfPeople > 1) {
      total += (formData.numberOfPeople - 1) * 300;
    }
    
    if (formData.accommodation === 'yes') {
      total += 1500;
    }
    
    return total;
  };

  const validatePhoneNumber = (code, number) => {
    if (!number) return false;
    
    const patterns = {
      '+977': /^[9][8-9][0-9]{8}$/,
      '+91': /^[6-9][0-9]{9}$/,
      '+1': /^[2-9][0-9]{9}$/,
      '+44': /^[0-9]{10}$/,
      '+61': /^[0-9]{9}$/,
      '+86': /^1[3-9][0-9]{9}$/,
      '+81': /^[0-9]{10}$/,
      '+49': /^1[5-7][0-9]{8,9}$/,
      '+33': /^[6-7][0-9]{8}$/,
      '+39': /^[3][0-9]{9}$/,
    };
    
    const pattern = patterns[code] || /^[0-9]{7,15}$/;
    return pattern.test(number);
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';
    
    if (!formData.phoneNumber) newErrors.phoneNumber = 'Phone number is required';
    else if (!validatePhoneNumber(formData.countryCode, formData.phoneNumber)) {
      const country = countryCodes.find(c => c.code === formData.countryCode);
      newErrors.phoneNumber = `Invalid phone number for ${country?.country || 'selected country'}`;
    }
    
    if (!formData.date) newErrors.date = 'Visit date is required';
    else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) newErrors.date = 'Date cannot be in the past';
    }
    
    if (!formData.time) newErrors.time = 'Time slot is required';
    
    if (formData.numberOfPeople < 1) newErrors.numberOfPeople = 'At least 1 person required';
    if (formData.numberOfPeople > 50) newErrors.numberOfPeople = 'Maximum 50 people allowed';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getFullPhoneNumber = () => {
    return `${formData.countryCode}${formData.phoneNumber}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error(' Please fix the errors in the form');
      return;
    }
    
    setIsSubmitting(true);
    setLoading(true);
    
    const totalAmount = calculatePrice();
    
    const bookingData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: getFullPhoneNumber(),
      date: formData.date,
      time: formData.time,
      numberOfPeople: formData.numberOfPeople,
      poojaType: formData.poojaType,
      accommodation: formData.accommodation,
      specialRequests: formData.specialRequests,
      totalAmount: totalAmount,
      countryCode: formData.countryCode
    };
    
    try {
      const response = await axios.post(`${API_BASE_URL}/api/bookings`, bookingData);
      
      if (response.data.success) {
        setShowConfirmation(true);
        toast.success(` Booking confirmed! Total: NPR ${totalAmount}`);
        
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            countryCode: '+977',
            phoneNumber: '',
            date: '',
            time: '',
            numberOfPeople: 1,
            poojaType: 'regular',
            accommodation: 'no',
            specialRequests: ''
          });
          setShowConfirmation(false);
        }, 3000);
      } else {
        toast.error(' Booking failed: ' + (response.data.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Booking error:', error);
      let errorMsg = 'Server error. Please try again.';
      
      if (error.response) {
        errorMsg = error.response.data?.error || error.response.data?.message || errorMsg;
      } else if (error.request) {
        errorMsg = `Cannot connect to the backend at ${API_BASE_URL}. Make sure it is running and try again.`;
      }
      
      toast.error(` Booking failed: ${errorMsg}`);
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const getSelectedCountryFlag = () => {
    const country = countryCodes.find(c => c.code === formData.countryCode);
    return country?.flag || '';
  };

  return (
    <BookingContainer id="booking">
      <ProgressBar style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
      
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
           Book Your Divine Visit
        </Title>
        <Subtitle>
          Reserve your pooja and accommodation at Sworgadwari Temple
        </Subtitle>
        
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Full Name <span className="required">*</span></Label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              error={errors.name}
            />
            {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Email <span className="required">*</span></Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              error={errors.email}
            />
            {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Phone Number <span className="required">*</span></Label>
            <PhoneGroup>
              <CountrySelect
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
              >
                {countryCodes.map(country => (
                  <option key={country.code} value={country.code}>
                    {country.flag} {country.code} - {country.country}
                  </option>
                ))}
              </CountrySelect>
              <Input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder={`Enter phone number (${getSelectedCountryFlag()})`}
                error={errors.phoneNumber}
              />
            </PhoneGroup>
            {errors.phoneNumber && <ErrorMessage>{errors.phoneNumber}</ErrorMessage>}
            <small style={{ color: '#666', fontSize: '0.75rem' }}>
              Example: {countryCodes.find(c => c.code === formData.countryCode)?.example}
            </small>
          </FormGroup>
          
          <FormGroup>
            <Label>Visit Date <span className="required">*</span></Label>
            <Input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              error={errors.date}
            />
            {errors.date && <ErrorMessage>{errors.date}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Time Slot <span className="required">*</span></Label>
            <Select name="time" value={formData.time} onChange={handleChange} error={errors.time}>
              <option value="">Select Time Slot</option>
              <option value="06:00"> 6:00 AM - Morning Aarti</option>
              <option value="09:00"> 9:00 AM - Regular Darshan</option>
              <option value="12:00"> 12:00 PM - Midday Special Pooja</option>
              <option value="15:00"> 3:00 PM - Evening Aarti Preparation</option>
              <option value="18:00"> 6:00 PM - Evening Aarti</option>
            </Select>
            {errors.time && <ErrorMessage>{errors.time}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Number of Devotees <span className="required">*</span></Label>
            <Input
              type="number"
              name="numberOfPeople"
              min="1"
              max="50"
              value={formData.numberOfPeople}
              onChange={handleChange}
              error={errors.numberOfPeople}
            />
            {errors.numberOfPeople && <ErrorMessage>{errors.numberOfPeople}</ErrorMessage>}
          </FormGroup>
          
          <FormGroup>
            <Label>Pooja Package</Label>
            <Select name="poojaType" value={formData.poojaType} onChange={handleChange}>
              <option value="regular"> Regular Pooja - NPR 500</option>
              <option value="vip"> VIP Pooja - NPR 2,500</option>
              <option value="premium"> Premium Pooja - NPR 5,500</option>
              <option value="elite"> Elite Pooja - NPR 11,000</option>
            </Select>
          </FormGroup>
          
          <FormGroup>
            <Label>Accommodation</Label>
            <Select name="accommodation" value={formData.accommodation} onChange={handleChange}>
              <option value="no"> Not Required</option>
              <option value="yes"> Yes (+ NPR 1,500)</option>
            </Select>
          </FormGroup>
          
          <FormGroup>
            <Label>Special Requests</Label>
            <TextArea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              placeholder="Any special requirements..."
            />
          </FormGroup>
          
          <PriceDisplay
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3> Total Amount: NPR {calculatePrice().toLocaleString()}</h3>
            <p> Pooja materials | ✓ Prasadam | ✓ Temple donation</p>
          </PriceDisplay>
          
          <AnimatePresence>
            {showConfirmation && (
              <ConfirmationCard
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <p> Booking Confirmed! Check your email for details.</p>
              </ConfirmationCard>
            )}
          </AnimatePresence>
          
          <SubmitButton
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSubmitting ? '⏳ Processing...' : ` Confirm & Pay NPR ${calculatePrice().toLocaleString()}`}
          </SubmitButton>
          
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#999', marginTop: '1rem' }}>
            By booking, you agree to our terms and conditions
          </p>
        </Form>
      </Container>
    </BookingContainer>
  );
}

export default BookingForm;