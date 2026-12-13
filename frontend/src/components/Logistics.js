
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const LogisticsContainer = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #1a1510, #2c2418);
  color: white;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 2.5rem;
  color: #d4af37;
  margin-bottom: 3rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    background: rgba(255,255,255,0.15);
  }

  .emoji {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #d4af37;
  }

  p {
    color: #ccc;
    margin-bottom: 0.5rem;
  }

  .price {
    color: #ffd700;
    font-size: 1.2rem;
    font-weight: bold;
    margin-top: 1rem;
  }
`;

const logisticsData = [
  {
    emoji: "",
    title: "Transportation",
    description: "Comfortable buses from major cities",
    details: "Kathmandu: 8 hrs | Pokhara: 4 hrs",
    price: "NPR 800-1500"
  },
  {
    emoji: "",
    title: "Accommodation",
    description: "Clean & peaceful rooms available",
    details: "Dharamshala & Guest houses",
    price: "NPR 500-3000/night"
  },
  {
    emoji: "",
    title: "Food Service",
    description: "Pure vegetarian prasadam",
    details: "Breakfast, Lunch, Dinner",
    price: "NPR 150/meal"
  },
  {
    emoji: "",
    title: "Pooja Items",
    description: "Complete pooja materials",
    details: "Flowers, incense, offerings",
    price: "NPR 200-2000"
  }
];

function Logistics() {
  return (
    <LogisticsContainer id="logistics">
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Travel & Logistics Guide
        </Title>
        
        <Grid>
          {logisticsData.map((item, index) => (
            <Card
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="emoji">{item.emoji}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p style={{ fontSize: '0.9rem' }}>{item.details}</p>
              <div className="price">{item.price}</div>
            </Card>
          ))}
        </Grid>
      </Container>
    </LogisticsContainer>
  );
}

export default Logistics;
