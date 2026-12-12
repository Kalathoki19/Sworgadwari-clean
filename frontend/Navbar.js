import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const NavContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  width: 100%;
  padding: 1rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${props => props.scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)'};
  backdrop-filter: blur(10px);
  box-shadow: ${props => props.scrolled ? '0 4px 30px rgba(0,0,0,0.1)' : 'none'};
  z-index: 1000;
  transition: all 0.3s ease;
`;

const Logo = styled(motion.div)`
  font-size: 1.8rem;
  font-weight: bold;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;

  &:hover {
    transform: scale(1.05);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: ${props => props.isOpen ? '0' : '-100%'};
    width: 80%;
    height: 100vh;
    background: white;
    flex-direction: column;
    justify-content: center;
    padding: 2rem;
    transition: 0.3s;
    box-shadow: -5px 0 20px rgba(0,0,0,0.1);
  }
`;

const NavLink = styled.a`
  text-decoration: none;
  color: #333;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  padding: 5px 0;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: #b8860b;
    transition: 0.3s;
  }

  &:hover::after {
    width: 100%;
  }
`;

const BookButton = styled(motion.button)`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
`;

const MobileMenu = styled.div`
  display: none;
  cursor: pointer;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <NavContainer
      scrolled={scrolled}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Logo whileHover={{ scale: 1.05 }} onClick={() => scrollTo('home')}>
         Sworgadwari
      </Logo>

      <MobileMenu onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </MobileMenu>

      <NavLinks isOpen={isOpen}>
        <NavLink onClick={() => scrollTo('home')}>Home</NavLink>
        <NavLink onClick={() => scrollTo('history')}>History</NavLink>
        <NavLink onClick={() => scrollTo('services')}>Services</NavLink>
        <NavLink onClick={() => scrollTo('logistics')}>Logistics</NavLink>
        <NavLink onClick={() => scrollTo('gallery')}>Gallery</NavLink>
        <NavLink onClick={() => scrollTo('contact')}>Contact</NavLink>
        <BookButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollTo('booking')}
        >
          Book Darshan
        </BookButton>
      </NavLinks>
    </NavContainer>
  );
}

export default Navbar;
