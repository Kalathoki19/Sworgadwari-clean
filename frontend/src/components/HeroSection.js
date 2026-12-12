
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const HeroContainer = styled.div`
  height: 100vh;
  background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5)),
    url('https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1600')
    center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0) 70%);
  border-radius: 50%;
  filter: blur(50px);
`;

const Content = styled(motion.div)`
  z-index: 2;
  max-width: 900px;
  padding: 0 20px;
`;

const Title = styled(motion.h1)`
  font-size: 4.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #d4af37);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.3rem;
  margin-bottom: 2rem;
  color: rgba(255,255,255,0.9);
`;

const Stats = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin: 3rem 0;
  
  @media (max-width: 768px) {
    gap: 1rem;
    flex-wrap: wrap;
  }
`;

const Stat = styled(motion.div)`
  text-align: center;
  
  h3 {
    font-size: 2rem;
    color: #d4af37;
  }
  
  p {
    color: white;
    font-size: 0.9rem;
  }
`;

const CTAGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const PrimaryButton = styled(motion.button)`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
`;

const SecondaryButton = styled(motion.button)`
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 15px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
`;

function HeroSection() {
  const [ref, inView] = useInView({ triggerOnce: true });

  return (
    <HeroContainer id="home">
      <FloatingElement
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      
      <Content
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <Title
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Welcome to Sworgadwari
        </Title>
        
        <Subtitle>
          Experience Divine Peace & Spiritual Enlightenment
        </Subtitle>

        <Stats>
          {[
            { number: '2300m', label: 'Above Sea Level' },
            { number: '100+', label: 'Years of Legacy' },
            { number: '50K+', label: 'Yearly Devotees' },
          ].map((stat, i) => (
            <Stat
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </Stat>
          ))}
        </Stats>

        <CTAGroup>
          <PrimaryButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book Darshan
          </PrimaryButton>
          
          <SecondaryButton
            whileHover={{ scale: 1.05, background: 'white', color: '#333' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
          </SecondaryButton>
        </CTAGroup>
      </Content>
    </HeroContainer>
  );
}

export default HeroSection;
