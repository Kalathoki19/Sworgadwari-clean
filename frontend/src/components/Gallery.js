
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const GalleryContainer = styled.section`
  padding: 80px 5%;
  background: #fff8f0;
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
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const GalleryItem = styled(motion.div)`
  position: relative;
  height: 300px;
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: 0.5s;
  }

  &:hover img {
    transform: scale(1.1);
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.4);
    opacity: 0;
    transition: 0.3s;
  }

  &:hover::after {
    opacity: 1;
  }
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
  cursor: pointer;
`;

const ModalImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  border-radius: 10px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  z-index: 2001;
`;

const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.2);
  border: none;
  color: white;
  cursor: pointer;
  padding: 1rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s;

  &:hover {
    background: rgba(255,255,255,0.4);
  }

  &:first-of-type {
    left: 20px;
  }

  &:last-of-type {
    right: 20px;
  }
`;

const galleryImages = [
  { id: 1, url: "https://assets-cdn.kantipurdaily.com/uploads/source/news/kantipur/2025/miscellaneous/sworgadwari-ashram-dang-2-0622025062129-1000x0.jpg", title: "Temple Main Gate" },
  { id: 2, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbxYS5iizAWH-IhAlJWRhSKcfHKXhNmOX7jg&s", title: "Pooja Ceremony" },
  { id: 3, url: "https://cdn1.prayagsamagam.com/media/2025/04/28141708/4-38.webp", title: "Himalayan View" },
  { id: 4, url: "https://cdn1.prayagsamagam.com/media/2025/04/28141710/5-34.webp", title: "Evening Aarti" },
  { id: 5, url: "https://asianheritagetreks.com/wp-content/uploads/2017/01/swargadwari.jpg", title: "Devotees Praying" },
  { id: 6, url: "https://cdn1.prayagsamagam.com/media/2025/04/28141706/3-39.webp", title: "Temple Architecture" }
  
];

function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedImage(galleryImages[index]);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <GalleryContainer id="gallery" ref={ref}>
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Temple Gallery
        </Title>
        
        <GalleryGrid>
          {galleryImages.map((image, index) => (
            <GalleryItem
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openModal(index)}
            >
              <img src={`${image.url}?w=400&h=300&fit=crop`} alt={image.title} />
            </GalleryItem>
          ))}
        </GalleryGrid>

        <AnimatePresence>
          {selectedImage && (
            <Modal
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <CloseButton onClick={() => setSelectedImage(null)}>
                <X size={40} />
              </CloseButton>
              <NavButton onClick={(e) => { e.stopPropagation(); prevImage(); }}>
                <ChevronLeft size={30} />
              </NavButton>
              <ModalImage src={selectedImage.url} alt={selectedImage.title} onClick={(e) => e.stopPropagation()} />
              <NavButton onClick={(e) => { e.stopPropagation(); nextImage(); }}>
                <ChevronRight size={30} />
              </NavButton>
            </Modal>
          )}
        </AnimatePresence>
      </Container>
    </GalleryContainer>
  );
}

export default Gallery;
