
import React from 'react';
import styled from 'styled-components';
import { Heart } from 'lucide-react';

const FooterContainer = styled.footer`
  background: #1a1510;
  color: #999;
  padding: 2rem;
  text-align: center;
`;

const Text = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const HeartIcon = styled(Heart)`
  color: #ff4444;
  fill: #ff4444;
  width: 18px;
  height: 18px;
`;

function Footer() {
  return (
    <FooterContainer>
      <Text>
         2026 Sworgadwari Temple. All Rights Reserved. Made with
        <HeartIcon /> for Divine Service
      </Text>
      <Text style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
        May peace and prosperity be with you--Saradh
      </Text>
    </FooterContainer>
  );
}

export default Footer;
