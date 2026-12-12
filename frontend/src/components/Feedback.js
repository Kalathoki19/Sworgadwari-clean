
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const FeedbackSection = styled.section`
  padding: 60px 5%;
  background: #fff8f0;
`;

const FormCard = styled(motion.form)`
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const StarRating = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 1rem 0;
  
  .star {
    font-size: 2rem;
    cursor: pointer;
    color: #ddd;
    transition: 0.3s;
    
    &.active {
      color: #ffd700;
    }
    
    &:hover {
      transform: scale(1.1);
    }
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  min-height: 100px;
  
  &:focus {
    border-color: #b8860b;
    outline: none;
  }
`;

const SubmitBtn = styled(motion.button)`
  width: 100%;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
`;

function Feedback() {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState({ name: '', email: '', comment: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Please provide a rating');
      return;
    }
    toast.success('Thank you for your feedback! 🙏');
    setRating(0);
    setFeedback({ name: '', email: '', comment: '' });
  };

  return (
    <FeedbackSection>
      <FormCard
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        onSubmit={handleSubmit}
      >
        <h2 style={{ textAlign: 'center', color: '#b8860b' }}>Devotee Feedback</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '1rem' }}>
          Share your spiritual experience
        </p>
        
        <StarRating>
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              className={`star ${rating >= star ? 'active' : ''}`}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          ))}
        </StarRating>
        
        <Input
          type="text"
          placeholder="Your Name"
          value={feedback.name}
          onChange={(e) => setFeedback({...feedback, name: e.target.value})}
          required
        />
        
        <Input
          type="email"
          placeholder="Your Email"
          value={feedback.email}
          onChange={(e) => setFeedback({...feedback, email: e.target.value})}
          required
        />
        
        <TextArea
          placeholder="Share your experience..."
          value={feedback.comment}
          onChange={(e) => setFeedback({...feedback, comment: e.target.value})}
          required
        />
        
        <SubmitBtn
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Submit Feedback 
        </SubmitBtn>
      </FormCard>
    </FeedbackSection>
  );
}

export default Feedback;
