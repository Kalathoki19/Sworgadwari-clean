
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AttractionsSection = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #f5f0e8, #fff8f0);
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
  margin-bottom: 3rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  
  h3 {
    color: #b8860b;
    margin: 0.5rem 0;
  }
  
  .distance {
    color: #666;
    font-size: 0.9rem;
  }
  
  p {
    color: #555;
    margin-top: 0.5rem;
  }
`;

const attractions = [
  { name: "Siddhathan Mandir,Belbas", distance: "22.5 km away", desc: "Ancient Shiva temple in the same municipality" },
  { name: "Gadhi Mai Temple", distance: "42 km away", desc: "Ancient Shiva temple in the same municipality" },
  
  { name: "Kotghar Mandir,Belbas", distance: "22 km away", desc: "Goddess Durga temple on hilltop" },
  { name: "Jhimruk River,Pyuthan Municipality", distance: "42 km away", desc: "Beautiful river valley views" }
];

function NearbyAttractions() {
  return (
    <AttractionsSection id="nearby">
      <Container>
        <Title>Nearby Tourist Attractions</Title>
        <Subtitle>Explore sacred places around Sworgadwari Temple</Subtitle>
        <Grid>
          {attractions.map((a, i) => (
            <Card key={i}>
              <div style={{ fontSize: '2rem', textAlign: 'center' }}>
                {i === 0 ? '🛕' : i === 1 ? '🏔️' : ''}
              </div>
              <h3>{a.name}</h3>
              <div className="distance"> {a.distance}</div>
              <p>{a.desc}</p>
            </Card>
          ))}
        </Grid>
      </Container>
    </AttractionsSection>
  );
}

export default NearbyAttractions;
