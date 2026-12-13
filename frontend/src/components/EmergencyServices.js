
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const EmergencySection = styled.section`
  padding: 60px 5%;
  background: linear-gradient(135deg, #fef3c7, #ffecd2);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const EmergencyCard = styled(motion.div)`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  border-left: 5px solid ${props => props.color || '#b8860b'};
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  
  .emoji {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  h3 {
    color: #333;
    margin-bottom: 0.5rem;
  }
  
  .phone {
    font-size: 1.5rem;
    font-weight: bold;
    color: ${props => props.color || '#b8860b'};
    margin: 0.5rem 0;
  }
  
  .description {
    color: #666;
    font-size: 0.9rem;
  }
`;

const emergencies = [
  { emoji: "", title: "Medical Emergency", phone: "102", desc: "24/7 Ambulance Service", color: "#ef4444" },
  { emoji: "", title: "Police Help", phone: "100", desc: "Security Assistance", color: "#3b82f6" },
  { emoji: "", title: "Spiritual Guidance", phone: "+977 986-1234567", desc: "Chief Priest", color: "#10b981" },
  { emoji: "", title: "Tourist Help Desk", phone: "+977 984-7654321", desc: "Multi-language Support", color: "#f59e0b" }
];

function EmergencyServices() {
  return (
    <EmergencySection>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem', color: '#b8860b' }}
      >
         Emergency & Support Services
      </motion.h2>
      
      <Grid>
        {emergencies.map((item, index) => (
          <EmergencyCard
            key={index}
            color={item.color}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="emoji">{item.emoji}</div>
            <h3>{item.title}</h3>
            <div className="phone">{item.phone}</div>
            <div className="description">{item.desc}</div>
          </EmergencyCard>
        ))}
      </Grid>
    </EmergencySection>
  );
}

export default EmergencyServices;
