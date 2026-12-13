
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, Music, Coffee, Camera, Heart } from 'lucide-react';

const ServicesContainer = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #f5f0e8 0%, #fff8f0 100%);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 2.5rem;
  color: #b8860b;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 3rem;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 2rem;
`;

const ServiceCard = styled(motion.div)`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  transition: 0.3s;
  cursor: pointer;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(184, 134, 11, 0.15);
  }

  svg {
    color: #b8860b;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 1rem;
  }

  p {
    color: #666;
    line-height: 1.6;
  }
`;

const services = [
  {
    icon: Calendar,
    title: "Daily Poojas",
    description: "Participate in traditional Vedic rituals and ceremonies performed by experienced priests."
  },
  {
    icon: Users,
    title: "Group Pilgrimage",
    description: "Organized group tours with complete arrangements for accommodation and transportation."
  },
  {
    icon: Music,
    title: "Bhajan Sandhya",
    description: "Evening devotional songs and meditation sessions in a peaceful environment."
  },
  {
    icon: Heart,
    title: "Spiritual Counseling",
    description: "Guidance from spiritual leaders for mental peace and enlightenment."
  },
  {
    icon: Coffee,
    title: "Prasad & Bhojan",
    description: "Pure vegetarian meals and sacred offerings made with devotion."
  },
  {
    icon: Camera,
    title: "Photography Tours",
    description: "Capture the beautiful moments and scenic Himalayan views."
  }
];

function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <ServicesContainer id="services" ref={ref}>
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Sacred Services
        </Title>
        <Subtitle>
          Discover the divine experiences we offer for your spiritual journey
        </Subtitle>
        
        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <service.icon size={48} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </Container>
    </ServicesContainer>
  );
}

export default Services;
