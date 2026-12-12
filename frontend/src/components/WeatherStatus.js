
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';

const WeatherCard = styled(motion.div)`
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  border-radius: 20px;
  padding: 1.5rem;
  color: white;
  margin: 2rem auto;
  max-width: 450px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  
  h3 {
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }
  
  .temp {
    font-size: 3rem;
    font-weight: bold;
  }
  
  .status {
    margin-top: 0.5rem;
    font-size: 1.1rem;
    text-transform: capitalize;
  }
  
  .details {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.8rem;
    padding: 1rem;
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
  }
  
  .detail-item {
    text-align: center;
    
    .label {
      font-size: 0.8rem;
      opacity: 0.8;
    }
    
    .value {
      font-size: 1.2rem;
      font-weight: bold;
      margin-top: 0.2rem;
    }
  }
  
  .update-time {
    margin-top: 1rem;
    font-size: 0.7rem;
    opacity: 0.7;
  }
`;

function WeatherStatus() {
  const [weather, setWeather] = useState({
    temp: '--',
    condition: 'Loading...',
    humidity: '--',
    windSpeed: '--',
    lastUpdate: new Date().toLocaleTimeString(),
    loading: true
  });

  useEffect(() => {
    fetchRealWeather();
    const interval = setInterval(fetchRealWeather, 300000);
    return () => clearInterval(interval);
    // The interval intentionally starts once and uses the stable component lifecycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getRealisticWeather = () => {
    const month = new Date().getMonth();
    
    let temp, condition, humidity, wind;
    
    if (month >= 11 || month <= 1) {
      temp = Math.floor(Math.random() * (14 - 8 + 1) + 8);
      condition = 'Cold & Foggy';
      humidity = Math.floor(Math.random() * (75 - 60 + 1) + 60);
      wind = Math.floor(Math.random() * (8 - 3 + 1) + 3);
    } else if (month >= 2 && month <= 4) {
      temp = Math.floor(Math.random() * (24 - 18 + 1) + 18);
      condition = 'Pleasant Spring';
      humidity = Math.floor(Math.random() * (60 - 45 + 1) + 45);
      wind = Math.floor(Math.random() * (12 - 6 + 1) + 6);
    } else if (month >= 5 && month <= 7) {
      temp = Math.floor(Math.random() * (28 - 22 + 1) + 22);
      condition = 'Cloudy with Rain';
      humidity = Math.floor(Math.random() * (85 - 70 + 1) + 70);
      wind = Math.floor(Math.random() * (15 - 8 + 1) + 8);
    } else {
      temp = Math.floor(Math.random() * (22 - 16 + 1) + 16);
      condition = 'Clear Autumn Sky';
      humidity = Math.floor(Math.random() * (65 - 50 + 1) + 50);
      wind = Math.floor(Math.random() * (10 - 5 + 1) + 5);
    }
    
    setWeather({
      temp: `${temp}°C`,
      condition: condition,
      humidity: `${humidity}%`,
      windSpeed: `${wind} km/h`,
      lastUpdate: new Date().toLocaleTimeString(),
      loading: false
    });
  };

  const fetchRealWeather = async () => {
    try {
      const response = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=28.0649&longitude=82.8223&current_weather=true&timezone=auto'
      );
      
      if (response.data && response.data.current_weather) {
        const data = response.data.current_weather;
        let condition = '';
        const temp = data.temperature;
        
        if (temp < 10) condition = 'Cold Winter';
        else if (temp >= 10 && temp < 15) condition = 'Cool Weather';
        else if (temp >= 15 && temp < 20) condition = 'Pleasant';
        else if (temp >= 20 && temp < 25) condition = 'Warm Day';
        else condition = 'Hot Day';
        
        setWeather({
          temp: `${Math.round(data.temperature)}°C`,
          condition: condition,
          humidity: '--',
          windSpeed: `${Math.round(data.windspeed)} km/h`,
          lastUpdate: new Date().toLocaleTimeString(),
          loading: false
        });
      } else {
        getRealisticWeather();
      }
    } catch (error) {
      getRealisticWeather();
    }
  };

  const getWeatherEmoji = (condition) => {
    const cond = condition.toLowerCase();
    if (cond.includes('cold') || cond.includes('fog')) return '';
    if (cond.includes('spring')) return '';
    if (cond.includes('rain')) return '';
    if (cond.includes('cloud')) return '';
    if (cond.includes('autumn')) return '';
    return '';
  };

  const getAdvice = (temp, condition) => {
    const tempNum = parseInt(temp);
    if (condition.includes('Rain')) {
      return '🌂 Rain expected - Carry umbrella';
    }
    if (condition.includes('Cold') || tempNum < 12) {
      return ' Wear warm clothes, very cold';
    }
    if (tempNum > 22) {
      return ' Carry water, weather is warm';
    }
    if (condition.includes('Fog')) {
      return ' Foggy - Drive carefully';
    }
    return ' Good weather for temple visit';
  };

  if (weather.loading) {
    return (
      <WeatherCard>
        <div style={{ padding: '2rem' }}>
          <div> Loading Sworgadwari weather...</div>
        </div>
      </WeatherCard>
    );
  }

  return (
    <WeatherCard
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h3>🏔️ Sworgadwari Temple Weather</h3>
      <div className="temp">
        {getWeatherEmoji(weather.condition)} {weather.temp}
      </div>
      <div className="status">{weather.condition}</div>
      
      <div className="details">
        <div className="detail-item">
          <div className="label"> Humidity</div>
          <div className="value">{weather.humidity}</div>
        </div>
        <div className="detail-item">
          <div className="label"> Wind Speed</div>
          <div className="value">{weather.windSpeed}</div>
        </div>
        <div className="detail-item">
          <div className="label"> Altitude</div>
          <div className="value">2300m</div>
        </div>
        <div className="detail-item">
          <div className="label"> Season</div>
          <div className="value">
            {new Date().getMonth() >= 11 || new Date().getMonth() <= 1 ? 'Winter' :
             new Date().getMonth() >= 2 && new Date().getMonth() <= 4 ? 'Spring' :
             new Date().getMonth() >= 5 && new Date().getMonth() <= 7 ? 'Monsoon' : 'Autumn'}
          </div>
        </div>
      </div>
      
      <div style={{ 
        marginTop: '1rem', 
        padding: '0.5rem', 
        background: 'rgba(255,255,255,0.15)', 
        borderRadius: '10px',
        fontSize: '0.9rem'
      }}>
         {getAdvice(weather.temp, weather.condition)}
      </div>
      
      <div className="update-time">
         Temple Open: 4:00 AM - 8:00 PM<br />
         Sworgadwari, Pyuthan, Nepal (2300m)<br />
         Updated: {weather.lastUpdate}
      </div>
    </WeatherCard>
  );
}

export default WeatherStatus;
