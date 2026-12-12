
// import React from 'react';
// import { Link } from 'react-router-dom';
// import HeroSection from '../components/HeroSection';
// import History from '../components/History';
// import TempleDetails from '../components/TempleDetails';
// import Services from '../components/Services';
// import Logistics from '../components/Logistics';
// import TempleFeatures from '../components/TempleFeatures';
// import NearbyAttractions from '../components/NearbyAttractions';
// import WeatherStatus from '../components/WeatherStatus';
// import PrasadBooking from '../components/PrasadBooking';
// import FestivalCalendar from '../components/FestivalCalendar';
// import Feedback from '../components/Feedback';
// import EmergencyServices from '../components/EmergencyServices';
// import Gallery from '../components/Gallery';
// import BookingForm from '../components/BookingForm';
// import Contact from '../components/Contact';
// import GlobalStyles from '../styles/globalStyles';
// import TempleMap from '../components/TempleMap';
// import TouristAttractions from '../components/TouristAttractions';



// function Home() {
//   return (
//     <>
//       <GlobalStyles />
//       <HeroSection />
//       <History />
//       <TempleDetails />
//       <Services />
//       <Logistics />
//       <TempleFeatures />
//       <NearbyAttractions />
//       <WeatherStatus />
//       <FestivalCalendar />
//       <PrasadBooking />
//       <Gallery />
//       <BookingForm />
//       <Feedback />
//       <EmergencyServices />
//       <TempleMap />
//       <TouristAttractions />
//       <Link to="/hotel-booking">
//         <button style={{
//           background: 'linear-gradient(135deg, #b8860b, #ffd700)',
//           color: 'white',
//           padding: '12px 24px',
//           border: 'none',
//           borderRadius: '30px',
//           cursor: 'pointer',
//           fontSize: '1rem',
//           marginBottom: '2rem'
//         }}>
//            Book Hotel / Lodge
//         </button>
//       </Link>
//       <Contact />
      
//     </>
//   );
// }

// export default Home;
import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import History from '../components/History';
import TempleDetails from '../components/TempleDetails';
import Services from '../components/Services';
import Logistics from '../components/Logistics';
import TempleFeatures from '../components/TempleFeatures';
import WeatherStatus from '../components/WeatherStatus';
import PrasadBooking from '../components/PrasadBooking';
import FestivalCalendar from '../components/FestivalCalendar';
import Feedback from '../components/Feedback';
import EmergencyServices from '../components/EmergencyServices';
import Gallery from '../components/Gallery';
import BookingForm from '../components/BookingForm';
import Contact from '../components/Contact';
import GlobalStyles from '../styles/globalStyles';
import TempleMap from '../components/TempleMap';
import TouristAttractions from '../components/TouristAttractions';

function Home() {
  return (
    <>
      <GlobalStyles />
      <HeroSection />
      <History />
      <TempleDetails />
      <Services />
      <Logistics />
      <TempleFeatures />
      <TouristAttractions />   {/* यो मात्र राख्नुहोस् */}
      <WeatherStatus />
      <FestivalCalendar />
      <PrasadBooking />
      <Gallery />
      <BookingForm />
      <Feedback />
      <EmergencyServices />
      <TempleMap />
      <Link to="/hotel-booking">
        <button style={{
          background: 'linear-gradient(135deg, #b8860b, #ffd700)',
          color: 'white',
          padding: '12px 24px',
          border: 'none',
          borderRadius: '30px',
          cursor: 'pointer',
          fontSize: '1rem',
          marginBottom: '2rem'
        }}>
           Book Hotel / Lodge
        </button>
      </Link>
      <Contact />
    </>
  );
}

export default Home;