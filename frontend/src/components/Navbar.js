// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { motion } from 'framer-motion';
// import { useNavigate, useLocation } from 'react-router-dom';

// const NavContainer = styled(motion.nav)`
//   position: fixed;
//   top: 0;
//   width: 100%;
//   padding: 0.8rem 5%;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: ${props => props.$scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)'};
//   backdrop-filter: blur(10px);
//   box-shadow: ${props => props.$scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none'};
//   z-index: 1000;
//   transition: all 0.3s ease;

//   @media (max-width: 768px) {
//     padding: 0.6rem 4%;
//   }
// `;

// const Logo = styled(motion.div)`
//   font-size: 1.5rem;
//   font-weight: bold;
//   background: linear-gradient(135deg, #b8860b, #ffd700);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 8px;

//   &:hover {
//     transform: scale(1.05);
//   }
  
//   @media (max-width: 768px) {
//     font-size: 1.1rem;
//   }
// `;

// const NavLinks = styled.div`
//   display: flex;
//   gap: 0.4rem;
//   align-items: center;
//   flex-wrap: wrap;
//   justify-content: flex-end;

//   @media (max-width: 1100px) {
//     gap: 0.3rem;
//   }

//   @media (max-width: 768px) {
//     position: fixed;
//     top: 0;
//     right: ${props => props.isOpen ? '0' : '-100%'};
//     width: 70%;
//     max-width: 260px;
//     height: 100vh;
//     background: white;
//     flex-direction: column;
//     justify-content: flex-start;
//     align-items: stretch;
//     padding: 80px 20px 20px;
//     transition: 0.3s ease-in-out;
//     box-shadow: -5px 0 20px rgba(0,0,0,0.15);
//     z-index: 1001;
//     gap: 0.5rem;
//     overflow-y: auto;
//     flex-wrap: nowrap;
//   }
// `;

// const NavLink = styled.span`
//   color: #333;
//   cursor: pointer;
//   font-weight: 500;
//   padding: 0.3rem 0.4rem;
//   font-size: 0.8rem;
//   transition: all 0.3s ease;
//   white-space: nowrap;
  
//   &:hover {
//     color: #b8860b;
//   }
  
//   @media (max-width: 1100px) {
//     font-size: 0.7rem;
//     padding: 0.2rem 0.3rem;
//   }
  
//   @media (max-width: 768px) {
//     width: 100%;
//     text-align: left;
//     padding: 0.7rem 0;
//     font-size: 0.9rem;
//     border-bottom: 1px solid #eee;
//     white-space: normal;
//   }
// `;

// const BookButton = styled(motion.button)`
//   background: linear-gradient(135deg, #b8860b, #ffd700);
//   color: white;
//   border: none;
//   padding: 5px 12px;
//   border-radius: 50px;
//   font-weight: 600;
//   cursor: pointer;
//   font-size: 0.7rem;
//   white-space: nowrap;
//   transition: all 0.3s ease;
  
//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: 0 4px 12px rgba(184, 134, 11, 0.3);
//   }
  
//   @media (max-width: 1100px) {
//     padding: 4px 10px;
//     font-size: 0.65rem;
//   }
  
//   @media (max-width: 768px) {
//     width: 100%;
//     text-align: center;
//     padding: 8px 12px;
//     font-size: 0.8rem;
//     white-space: normal;
//   }
// `;

// const MobileMenu = styled.div`
//   display: none;
//   cursor: pointer;
//   font-size: 1.5rem;
//   z-index: 1002;

//   @media (max-width: 768px) {
//     display: block;
//   }
  
//   &:hover {
//     opacity: 0.7;
//   }
// `;

// const MobileOverlay = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background: rgba(0,0,0,0.5);
//   z-index: 1000;
//   display: ${props => props.isOpen ? 'block' : 'none'};
// `;

// function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navigateToHomeAndScroll = (sectionId) => {
//     if (location.pathname !== '/') {
//       navigate('/');
//       setTimeout(() => {
//         const element = document.getElementById(sectionId);
//         if (element) element.scrollIntoView({ behavior: 'smooth' });
//       }, 150);
//     } else {
//       const element = document.getElementById(sectionId);
//       if (element) element.scrollIntoView({ behavior: 'smooth' });
//     }
//     setIsOpen(false);
//   };

//   const goToHome = () => {
//     navigate('/');
//     setIsOpen(false);
//   };

//   const closeMenu = () => {
//     setIsOpen(false);
//   };

//   return (
//     <>
//       <NavContainer $scrolled={scrolled} initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
//         <Logo whileHover={{ scale: 1.05 }} onClick={goToHome}>
//           🕉️ Sworgadwari
//         </Logo>

//         <MobileMenu onClick={() => setIsOpen(!isOpen)}>
//           {isOpen ? '✕' : '☰'}
//         </MobileMenu>

//         <NavLinks isOpen={isOpen}>
//           <NavLink onClick={() => navigateToHomeAndScroll('home')}>Home</NavLink>
//           <NavLink onClick={() => navigateToHomeAndScroll('history')}>History</NavLink>
//           <NavLink onClick={() => navigateToHomeAndScroll('services')}>Services</NavLink>
//           <NavLink onClick={() => navigateToHomeAndScroll('logistics')}>Logistics</NavLink>
//           <NavLink onClick={() => navigateToHomeAndScroll('attractions')}>Attractions</NavLink>
//           <NavLink onClick={() => navigateToHomeAndScroll('gallery')}>Gallery</NavLink>
//           <Link to="/#attractions">Attractions</Link>
//           <NavLink onClick={() => navigateToHomeAndScroll('contact')}>Contact</NavLink>
          
//           <BookButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigateToHomeAndScroll('booking')}>
//             🙏 Book Darshan
//           </BookButton>
          
          
//         </NavLinks>
//       </NavContainer>
      
//       <MobileOverlay isOpen={isOpen} onClick={closeMenu} />
//     </>
//   );
// }

// export default Navbar;
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const NavContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  width: 100%;
  padding: 0.8rem 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${props => props.$scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)'};
  backdrop-filter: blur(10px);
  box-shadow: ${props => props.$scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none'};
  z-index: 1000;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    padding: 0.6rem 4%;
  }
`;

const Logo = styled(motion.div)`
  font-size: 1.5rem;
  font-weight: bold;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;

  @media (max-width: 1100px) {
    gap: 0.3rem;
  }

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: ${props => props.isOpen ? '0' : '-100%'};
    width: min(85vw, 320px);
    max-width: 100%;
    height: 100vh;
    height: 100dvh;
    background: white;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    padding: 80px 20px 20px;
    transition: 0.3s ease-in-out;
    box-shadow: -5px 0 20px rgba(0,0,0,0.15);
    z-index: 1001;
    gap: 0.5rem;
    overflow-y: auto;
    flex-wrap: nowrap;
  }
`;

const NavLink = styled.span`
  color: #333;
  cursor: pointer;
  font-weight: 500;
  padding: 0.3rem 0.4rem;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  white-space: nowrap;
  
  &:hover {
    color: #b8860b;
  }
  
  @media (max-width: 1100px) {
    font-size: 0.7rem;
    padding: 0.2rem 0.3rem;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    text-align: left;
    padding: 0.7rem 0;
    font-size: 0.9rem;
    border-bottom: 1px solid #eee;
    white-space: normal;
  }
`;

const BookButton = styled(motion.button)`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  border: none;
  padding: 5px 12px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.7rem;
  white-space: nowrap;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(184, 134, 11, 0.3);
  }
  
  @media (max-width: 1100px) {
    padding: 4px 10px;
    font-size: 0.65rem;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    text-align: center;
    padding: 8px 12px;
    font-size: 0.8rem;
    white-space: normal;
  }
`;

const MobileMenu = styled.div`
  display: none;
  cursor: pointer;
  font-size: 1.5rem;
  z-index: 1002;

  @media (max-width: 768px) {
    display: block;
  }
  
  &:hover {
    opacity: 0.7;
  }
`;

const MobileOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
  display: ${props => props.isOpen ? 'block' : 'none'};
`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToHomeAndScroll = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const yOffset = -80;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 150);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const yOffset = -80;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const goToHome = () => {
    navigate('/');
    setIsOpen(false);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <NavContainer
        $scrolled={scrolled}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Logo whileHover={{ scale: 1.05 }} onClick={goToHome}>
          🕉️ Sworgadwari
        </Logo>

        <MobileMenu onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </MobileMenu>

        <NavLinks isOpen={isOpen}>
          <NavLink onClick={() => navigateToHomeAndScroll('home')}>Home</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('history')}>History</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('services')}>Services</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('logistics')}>Logistics</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('attractions')}>Attractions</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('gallery')}>Gallery</NavLink>
          <NavLink onClick={() => navigateToHomeAndScroll('contact')}>Contact</NavLink>

          <BookButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigateToHomeAndScroll('booking')}
          >
            🙏 Book Darshan
          </BookButton>
        </NavLinks>
      </NavContainer>

      <MobileOverlay isOpen={isOpen} onClick={closeMenu} />
    </>
  );
}

export default Navbar;