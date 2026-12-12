import React from 'react';
import styled from 'styled-components';

const MapContainer = styled.div`
  padding: 60px 5%;
  background: #fff8f0;
  text-align: center;
`;

const MapTitle = styled.h2`
  color: #b8860b;
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const MapWrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

const MapIframe = styled.iframe`
  width: 100%;
  height: 450px;
  border: none;
`;

const AddressBox = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 15px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
`;

const Button = styled.a`
  display: inline-block;
  margin-top: 1rem;
  padding: 12px 24px;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  text-decoration: none;
  border-radius: 30px;
  font-weight: 600;
  &:hover {
    transform: translateY(-2px);
  }
`;

function TempleMap() {
  const directionsUrl = "https://www.google.com/maps/dir//28.1213000,82.6734861";

  return (
    <MapContainer>
      <MapTitle> स्वर्गद्वारी मन्दिरको स्थान</MapTitle>
      <MapWrapper>
        <MapIframe 
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7000!2d82.6734861!3d28.1213000!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzE2LjciTiA4MsKwNDAnMjQuNiJF!5e1!3m2!1sen!2snp!4v1700000000000" 
          title="Sworgadwari Temple Location"
          allowFullScreen=""
          loading="lazy"
        />
      </MapWrapper>
      
      <AddressBox>
        <h3> Sworgadwari Temple</h3>
        <p>Pyuthan District, Lumbini Province, Nepal</p>
        <p> Coordinates: 28.1213° N, 82.6735° E</p>
        <p> Altitude: ~2,300 meters (7,500 feet)</p>
        <Button href={directionsUrl} target="_blank" rel="noopener noreferrer">
           मन्दिर जाने बाटो हेर्नुहोस्
        </Button>
      </AddressBox>
    </MapContainer>
  );
}

export default TempleMap;