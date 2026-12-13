
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FeaturesSection = styled.section`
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
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #ccc;
  margin-bottom: 3rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: rgba(255,255,255,0.1);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  
  h3 {
    color: #d4af37;
    margin: 1rem 0;
  }
  
  p {
    color: #ccc;
    line-height: 1.6;
  }
`;

const features = [
  { emoji: "🕳️", title: "Meditation Cave (Gufa)", desc: "Sacred cave where Swami Kripasharananda meditated" },
  { emoji: "🛕", title: "Main Shrine", desc: "Lord Shiva's sacred temple with divine energy" },
  { emoji: "✨", title: "Aarti Platform", desc: "Daily morning and evening aarti ceremonies" }
];

function TempleFeatures() {
  return (
    <FeaturesSection id="features">
      <Container>
        <Title>Temple Features & Sacred Spaces</Title>
        <Subtitle>Explore the spiritual spaces within Sworgadwari Temple</Subtitle>
        <Grid>
          {features.map((f, i) => (
            <Card key={i}>
              <div style={{ fontSize: '3rem' }}>{f.emoji}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Card>
          ))}
        </Grid>
      </Container>
    </FeaturesSection>
  );
}

export default TempleFeatures;
