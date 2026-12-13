import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const HistoryContainer = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #fff8f0 0%, #f0e6d2 100%);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 2.5rem;
  color: #b8860b;
  margin-bottom: 2rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #b8860b, #ffd700);
  }
`;

const SubTitle = styled(motion.h3)`
  text-align: center;
  font-size: 1.5rem;
  color: #d4a017;
  margin-bottom: 2rem;
  font-style: italic;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const TextContent = styled(motion.div)`
  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #555;
    margin-bottom: 1.5rem;
    text-align: justify;
  }
`;

const StatsContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0,0,0,0.05);
  transition: 0.3s;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(184, 134, 11, 0.15);
  }

  h3 {
    font-size: 2.5rem;
    color: #b8860b;
    margin-bottom: 0.5rem;
  }

  p {
    color: #666;
    font-size: 1rem;
  }
`;

// New styled components for Maha Prabhu section
const MahaPrabhuSection = styled(motion.div)`
  margin-top: 4rem;
  background: linear-gradient(135deg, rgba(184, 134, 11, 0.1) 0%, rgba(255, 215, 0, 0.1) 100%);
  border-radius: 20px;
  padding: 3rem 2rem;
  border: 1px solid rgba(184, 134, 11, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '🔱';
    position: absolute;
    font-size: 8rem;
    opacity: 0.05;
    bottom: -20px;
    right: -20px;
    pointer-events: none;
  }
`;

const MahaPrabhuTitle = styled.h3`
  text-align: center;
  font-size: 2rem;
  color: #b8860b;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;

  span {
    font-size: 2.5rem;
  }
`;

const MahaPrabhuSubTitle = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: #d4a017;
  margin-bottom: 2rem;
  font-style: italic;
`;

const MahaPrabhuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MahaCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  transition: 0.3s;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(184, 134, 11, 0.2);
  }

  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  h4 {
    color: #b8860b;
    font-size: 1.3rem;
    margin-bottom: 1rem;
    border-bottom: 2px solid #ffd700;
    display: inline-block;
    padding-bottom: 0.3rem;
  }

  p {
    color: #666;
    line-height: 1.6;
    font-size: 0.95rem;
  }
`;

const MantraBox = styled.div`
  text-align: center;
  margin-top: 2rem;
  padding: 1.5rem;
  background: rgba(184, 134, 11, 0.15);
  border-radius: 50px;
  
  p {
    font-size: 1.2rem;
    color: #b8860b;
    font-family: 'monospace';
    margin: 0;
    
    &:first-child {
      font-size: 1.3rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }
  }
`;

function History() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <HistoryContainer id="history" ref={ref}>
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Sacred History
        </Title>
        
        <SubTitle
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          श्री स्वर्गद्वारी धामको पवित्र इतिहास
        </SubTitle>
        
        <Content>
          <TextContent
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Sworgadwari Temple, located in the Pyuthan district of Nepal, is a sacred pilgrimage site 
              dedicated to Lord Shiva. Established over 100 years ago by the revered saint Swami 
              Guru Maharaj Narayan Gautam Khatri, this temple holds immense spiritual significance for devotees worldwide.
            </p>
            <p>
              The temple complex is situated at an altitude of 2,300 meters, offering breathtaking 
              views of the Himalayan range. It is believed that Swami HamshwNandw attained 
              mahasamadhi at this very location, making it a powerful spiritual vortex.
            </p>
            <p>
              Thousands of pilgrims visit during Maha Shivaratri and other holy occasions to seek 
              blessings and experience the divine energy that permeates this sacred ground.
            </p>
            
          </TextContent>

          <StatsContainer
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <StatCard>
              <h3>100+</h3>
              <p>Years of History</p>
            </StatCard>
            <StatCard>
              <h3>2,300m</h3>
              <p>Above Sea Level</p>
            </StatCard>
            <StatCard>
              <h3>200K+</h3>
              <p>Annual Devotees</p>
            </StatCard>
            <StatCard>
              <h3>24/7</h3>
              <p>Divine Energy</p>
            </StatCard>
          </StatsContainer>
        </Content>

        {/* Sworgadwari Maha Prabhu Section - NEW */}
        <MahaPrabhuSection
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <MahaPrabhuTitle>
            <span>🔱</span>
            श्री स्वर्गद्वारी महाप्रभु
            <span>🔱</span>
          </MahaPrabhuTitle>
          <MahaPrabhuSubTitle>
            Sworgadwari Maha Prabhu - The Supreme Divine Manifestation
          </MahaPrabhuSubTitle>

          <MahaPrabhuGrid>
            <MahaCard>
              <div className="icon"></div>
              <h4>Divine Presence</h4>
              <p>
                Maha Prabhu is believed to be the supreme divine manifestation residing at Sworgadwari. 
                Devotees believe that Maha Prabhu's divine presence protects all pilgrims and grants 
                spiritual liberation (Moksha) to those who worship with pure devotion.
              </p>
            </MahaCard>

            <MahaCard>
              <div className="icon"></div>
              <h4>Sacred Legend</h4>
              <p>
                According to local legends, Maha Prabhu appeared to Swami Kripasharananda in a divine 
                vision, instructing him to establish the temple at this very location. The deity is 
                worshipped in the form of sacred Shiva Linga.
              </p>
            </MahaCard>

            <MahaCard>
              <div className="icon"></div>
              <h4>Blessings</h4>
              <p>
                Worshipping Maha Prabhu brings spiritual liberation, removal of obstacles, peace, 
                prosperity, health, and healing. The deity is known to fulfill the sincere wishes 
                of devoted pilgrims who visit with pure heart.
              </p>
            </MahaCard>
          </MahaPrabhuGrid>

          <MahaPrabhuGrid>
            <MahaCard>
              <div className="icon"></div>
              <h4>Sacred Festivals</h4>
              <p>
                Major festivals celebrated at Sworgadwari include Maha Shivaratri, Janai Purnima, 
                Bala Chaturdashi, and Haribodhini Ekadashi. Thousands of devotees gather during 
                these auspicious occasions to seek Maha Prabhu's blessings.
              </p>
            </MahaCard>

            <MahaCard>
              <div className="icon"></div>
              <h4>Spiritual Significance</h4>
              <p>
                The temple is considered one of the 108 Shiva temples mentioned in Hindu scriptures. 
                It is believed that offering prayers here helps ancestors attain salvation and cleanses 
                devotees of their sins.
              </p>
            </MahaCard>

            <MahaCard>
              <div className="icon"></div>
              <h4>Miracles</h4>
              <p>
                Many devotees have reported miraculous experiences and wish fulfillments after 
                visiting Sworgadwari Maha Prabhu. The divine energy at this sacred site is said to 
                be transformative and life-changing.
              </p>
            </MahaCard>
          </MahaPrabhuGrid>

          <MantraBox>
            <p>ॐ नमः शिवाय || ॐ स्वर्गद्वारी महाप्रभवे नमः ||</p>
            <p> "स्वर्गद्वारी महाप्रभुको कृपाले सबै पाप नाश हुन्छन्" </p>
            <p> "By the grace of Sworgadwari Maha Prabhu, all sins are destroyed" </p>
          </MantraBox>
        </MahaPrabhuSection>
      </Container>
    </HistoryContainer>
  );
}

export default History;