
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, Star, Navigation, Calendar } from 'lucide-react';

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
  font-size: 1.1rem;
`;

const CategoryTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const Tab = styled(motion.button)`
  padding: 10px 25px;
  background: ${props => props.active ? 'linear-gradient(135deg, #b8860b, #ffd700)' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const AttractionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
`;

const AttractionCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
`;

const ImageContainer = styled.div`
  height: 220px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: 0.5s;
  }
  
  &:hover img {
    transform: scale(1.1);
  }
`;

const Badge = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  background: ${props => props.type === 'temple' ? '#b8860b' : props.type === 'lake' ? '#2196f3' : '#4caf50'};
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  z-index: 1;
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const PlaceName = styled.h3`
  font-size: 1.3rem;
  color: #333;
  margin-bottom: 0.5rem;
`;

const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const Description = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  flex-wrap: wrap;
`;

const Info = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  color: #888;
  font-size: 0.85rem;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const Distance = styled.div`
  background: #f5f5f5;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  color: #b8860b;
  font-weight: 600;
`;

const Modal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.95);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow-y: auto;
`;

const ModalContent = styled(motion.div)`
  background: white;
  max-width: 600px;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
`;

const ModalBody = styled.div`
  padding: 2rem;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: #b8860b;
    color: white;
  }
`;

const attractions = {
  temples: [
    {
      id: 1,
      name: "Siddhathan Mandir",
      location: "Ward No. 6, Sworgadwari Nagarpalika, Pyuthan, Belbas",
      distance: "2.5 km from Sworgadwari",
      description: "Siddhathan Mandir is a sacred Shiva temple located in the same municipality. This ancient temple is known for its spiritual significance and peaceful environment. Devotees believe that Lord Shiva himself meditated here.",
      history: "Established over 200 years ago, Siddhathan Mandir has been a center of spiritual learning. The temple features unique architecture and houses a sacred Shivalinga.",
      timings: "5:00 AM - 7:00 PM",
      phone: "+977 986-1234567",
      entryFee: "Free",
      bestTime: "Oct - March",
      image: "https://scontent.fktm10-1.fna.fbcdn.net/v/t39.30808-6/927731801_2560076911064910_3700185551057197052_n.jpg?stp=dst-jpg_tt6&cstp=mx1024x1024&ctp=s1024x1024&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ElolIkIOsUgQ7kNvwE0W1mq&_nc_oc=Adr0xaAgqivqPTnp4a5dZcCMMExf7IxbPC26IjtiOGUhZgCCoQJGi-3ARaSDbD-s69Us72nySIIf7Dyc52rzmdjF&_nc_zt=23&_nc_ht=scontent.fktm10-1.fna&_nc_gid=YuTxrFrNqLXzfAEC5TSU1A&_nc_ss=7b3a8&oh=00_AQU-KEWGhnaOq8oPr_Y7al2YV4Z0vX0WClipftAF6x0i5w&oe=6B23D00B",
      rating: 4.8,
      type: "temple"
    },
    {
      id: 2,
      name: "Pandeshwor Mahadev Temple",
      location: "Dang District, Nepal",
      distance: "45 km from Sworgadwari",
      description: "Pandeshwor Mahadev Temple is one of the most famous Shiva temples in Dang district. Located in a scenic area, this temple attracts thousands of devotees especially during Maha Shivaratri. The temple is known for its peaceful atmosphere and beautiful surroundings.",
      history: "The temple is believed to be established during the medieval period. It is said that Pandavas spent some time here during their exile, hence the name Pandeshwor.",
      timings: "5:00 AM - 8:00 PM",
      phone: "+977 985-1234567",
      entryFee: "Free",
      bestTime: "Feb-March (Shivaratri)",
      image: "https://64.media.tumblr.com/7e4818187bf94c882e53e10f18229e0a/tumblr_p7uqbwQZqW1ru322to2_r1_540.jpg",
      rating: 4.7,
      type: "temple"
    },
    {
      id: 3,
      name: "Ambekeshwor Mahadev Temple",
      location: "Ghorahi, Dang District",
      distance: "50 km from Sworgadwari",
      description: "Ambekeshwor Mahadev Temple is a prominent Shiva temple located in Ghorahi, the largest city of Dang district. The temple features beautiful architecture and a sacred pond nearby. It is a major pilgrimage site for devotees from across Lumbini Province.",
      history: "This ancient temple has been a center of worship for centuries. The temple complex includes a large pond (ambe) which never dries up, considered holy by devotees.",
      timings: "4:00 AM - 9:00 PM",
      phone: "+977 982-1234567",
      entryFee: "Free",
      bestTime: "Shrawan (July-Aug) Mondays",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Ambikeshwari_Temple_%E0%A4%85%E0%A4%AE%E0%A5%8D%E0%A4%AC%E0%A4%BF%E0%A4%95%E0%A5%87%E0%A4%B6%E0%A5%8D%E0%A4%B5%E0%A4%B0%E0%A5%80_%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A4%BF%E0%A4%B0%2C_Ghorahi.jpg",
      rating: 4.6,
      type: "temple"
    },
    {
      id: 4,
      name: "Kothiveer Temple",
      location: "Pyuthan District, Nepal",
      distance: "25 km from Sworgadwari",
      description: "Kothiveer Temple is a sacred shrine dedicated to a local deity. Located in a serene setting, this temple is known for its spiritual energy and beautiful hilltop views. The temple holds special significance for the local community and attracts pilgrims from nearby districts.",
      history: "Kothiveer has been a center of faith for generations. The temple is associated with local legends and is believed to protect the region from evil forces.",
      timings: "6:00 AM - 6:00 PM",
      phone: "+977 984-7654321",
      entryFee: "Free",
      bestTime: "Throughout the year",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeHqc1lYXlUxzgBVGFx79WV7I7AVWXQrAU6w&s",
      rating: 4.5,
      type: "temple"
    },
    {
      id: 5,
      name: "Durga Temple",
      location: "Ward No. 6, Sworgadwari Nagarpalika, Pyuthan, Belbas",
      distance: "15 km from Sworgadwari",
      description: "Ancient temple dedicated to Goddess Durga, located on a hilltop offering panoramic views of Pyuthan valley.",
      timings: "6:00 AM - 6:00 PM",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/03/1f/24/vatsala-durga-temple.jpg?w=1100&h=1100&s=1",
      rating: 4.5,
      type: "temple"
    },
    {
      id: 6,
      name: "Khaira Danda",
      location: "Sworgadwari Rural Municipality",
      distance: "8 km from Sworgadwari",
      description: "Scenic viewpoint with natural beauty and small shrine.",
      timings: "Open 24 hours",
      image: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073",
      rating: 4.3,
      type: "temple"
    }
  ],
  natural: [
    {
      id: 7,
      name: "Jakhera Tal (Lake)",
      location: "Lamahi, Dang District",
      distance: "55 km from Sworgadwari",
      description: "Jakhera Tal is a beautiful natural lake located in Lamahi, Dang. This serene lake is surrounded by lush greenery and offers a peaceful escape for nature lovers. The lake is home to various bird species and is perfect for photography, boating, and picnics.",
      history: "This natural lake has been a local attraction for decades. It serves as an important water source for the region and is considered sacred by locals.",
      timings: "Sunrise to Sunset",
      bestTime: "Oct - Feb (Winter months)",
      entryFee: "Free",
      activities: "Boating, Bird watching, Photography",
      image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f",
      rating: 4.6,
      type: "lake"
    },
    {
      id: 8,
      name: "Jhimruk River Valley",
      location: "Pyuthan District",
      distance: "12 km from Sworgadwari",
      description: "Beautiful river valley with scenic landscapes, perfect for nature walks and photography.",
      timings: "Sunrise to Sunset",
      bestTime: "Oct - Dec",
      image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f",
      rating: 4.6,
      type: "natural"
    },
    {
      id: 9,
      name: "Swargadwari Hill Viewpoint",
      location: "Near Temple Complex",
      distance: "1 km from Temple",
      description: "Stunning panoramic view of Himalayan range including Dhaulagiri and Annapurna.",
      timings: "Best at sunrise",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      rating: 4.9,
      type: "natural"
    }
  ],
  cultural: [
    {
      id: 10,
      name: "Pyuthan Palace",
      location: "Pyuthan Municipality",
      distance: "18 km from Sworgadwari",
      description: "Historical palace showcasing medieval Nepali architecture and royal heritage.",
      timings: "10:00 AM - 4:00 PM (Closed Monday)",
      entryFee: "NPR 100",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
      rating: 4.4,
      type: "cultural"
    }
  ]
};

function TouristAttractions() {
  const [activeCategory, setActiveCategory] = useState('temples');
  const [selectedPlace, setSelectedPlace] = useState(null);

  const getCategoryPlaces = () => {
    switch(activeCategory) {
      case 'temples': return attractions.temples;
      case 'natural': return attractions.natural;
      case 'cultural': return attractions.cultural;
      default: return attractions.temples;
    }
  };

  const getCategoryTitle = () => {
    switch(activeCategory) {
      case 'temples': return ' Temples & Shrines';
      case 'natural': return ' Natural Sites & Lakes';
      case 'cultural': return ' Cultural Heritage';
      default: return ' Temples & Shrines';
    }
  };

  return (
    <>
      <AttractionsSection id="attractions">
        <Container>
          <Title
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Nearby Tourist Attractions
          </Title>
          <Subtitle>
            Explore sacred temples, beautiful lakes, and heritage sites around Sworgadwari
          </Subtitle>

          <CategoryTabs>
            <Tab
              active={activeCategory === 'temples'}
              onClick={() => setActiveCategory('temples')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
               Temples & Shrines (8)
            </Tab>
            <Tab
              active={activeCategory === 'natural'}
              onClick={() => setActiveCategory('natural')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
               Natural Sites & Lakes (3)
            </Tab>
            <Tab
              active={activeCategory === 'cultural'}
              onClick={() => setActiveCategory('cultural')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
               Cultural Heritage (1)
            </Tab>
          </CategoryTabs>

          <AttractionsGrid>
            {getCategoryPlaces().map((place, index) => (
              <AttractionCard
                key={place.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedPlace(place)}
              >
                <ImageContainer>
                  <img src={`${place.image}?w=400&h=250&fit=crop`} alt={place.name} />
                  <Badge type={place.type || activeCategory.slice(0, -1)}>
                    {place.type === 'lake' ? ' Lake' : 
                     place.type === 'temple' ? ' Temple' : 
                     activeCategory === 'natural' ? '🏔️ Nature' : '🏛️ Heritage'}
                  </Badge>
                </ImageContainer>
                <Content>
                  <PlaceName>
                    {place.type === 'lake' && ' '}
                    {place.type === 'temple' && ' '}
                    {place.name}
                  </PlaceName>
                  <Location>
                    <MapPin size={16} />
                    <span>{place.location}</span>
                  </Location>
                  <Description>
                    {place.description.substring(0, 100)}...
                  </Description>
                  <InfoRow>
                    <Info>
                      <Navigation size={14} />
                      <span>{place.distance}</span>
                    </Info>
                    {place.rating && (
                      <Info>
                        <Star size={14} style={{ fill: '#ffd700', color: '#ffd700' }} />
                        <span>{place.rating}</span>
                      </Info>
                    )}
                    <Distance>
                      View Details →
                    </Distance>
                  </InfoRow>
                </Content>
              </AttractionCard>
            ))}
          </AttractionsGrid>
        </Container>
      </AttractionsSection>

      <AnimatePresence>
        {selectedPlace && (
          <Modal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPlace(null)}
          >
            <ModalContent
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <CloseButton onClick={() => setSelectedPlace(null)}>✕</CloseButton>
              <ModalImage src={`${selectedPlace.image}?w=800&h=400&fit=crop`} alt={selectedPlace.name} />
              <ModalBody>
                <h2 style={{ color: '#b8860b', marginBottom: '1rem' }}>
                  {selectedPlace.type === 'lake' && '💧 '}
                  {selectedPlace.type === 'temple' && ' '}
                  {selectedPlace.name}
                </h2>
                <Location style={{ marginBottom: '1rem' }}>
                  <MapPin size={18} /> {selectedPlace.location}
                </Location>
                <p style={{ lineHeight: 1.8, color: '#555', marginBottom: '1rem' }}>
                  {selectedPlace.description}
                </p>
                {selectedPlace.history && (
                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ color: '#b8860b', marginBottom: '0.5rem' }}> History</h4>
                    <p style={{ color: '#666' }}>{selectedPlace.history}</p>
                  </div>
                )}
                {selectedPlace.activities && (
                  <div style={{ marginBottom: '1rem' }}>
                    <h4 style={{ color: '#b8860b', marginBottom: '0.5rem' }}> Activities</h4>
                    <p style={{ color: '#666' }}>{selectedPlace.activities}</p>
                  </div>
                )}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: '1rem',
                  marginTop: '1rem',
                  padding: '1rem',
                  background: '#f5f5f5',
                  borderRadius: '10px'
                }}>
                  <Info>
                    <Clock size={16} /> {selectedPlace.timings}
                  </Info>
                  {selectedPlace.entryFee && (
                    <Info>
                       Entry: {selectedPlace.entryFee}
                    </Info>
                  )}
                  {selectedPlace.bestTime && (
                    <Info>
                      <Calendar size={16} /> Best: {selectedPlace.bestTime}
                    </Info>
                  )}
                  {selectedPlace.phone && (
                    <Info>
                      <Phone size={16} /> {selectedPlace.phone}
                    </Info>
                  )}
                </div>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                  <button
                    onClick={() => window.open(`https://maps.google.com?q=${selectedPlace.location}`, '_blank')}
                    style={{
                      background: 'linear-gradient(135deg, #b8860b, #ffd700)',
                      color: 'white',
                      border: 'none',
                      padding: '10px 30px',
                      borderRadius: '25px',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                     Get Directions
                  </button>
                </div>
              </ModalBody>
            </ModalContent>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}

export default TouristAttractions;
