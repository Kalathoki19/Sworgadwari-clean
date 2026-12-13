
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MapPin, Clock, Users, 
  Utensils, Languages, Eye,
  Trees, Landmark,
  Gift, Heart, Shield, CalendarDays
} from 'lucide-react';

const DetailsSection = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #fff8f0, #f5f0e8);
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 350px), 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const InfoCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 1.8rem;
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
  transition: 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.12);
  }
  
  h3 {
    color: #b8860b;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.3rem;
  }
  
  .info-row {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.8rem 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    svg {
      color: #b8860b;
      min-width: 20px;
    }
    
    .label {
      font-weight: 600;
      color: #333;
      width: 100px;
    }
    
    .value {
      color: #666;
      flex: 1;
    }
  }
`;

const FullWidthCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
  
  h3 {
    color: #b8860b;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.3rem;
  }
  
  p {
    line-height: 1.8;
    color: #555;
    margin-bottom: 1rem;
  }
`;

function TempleDetails() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <DetailsSection id="temple-details" ref={ref}>
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          🛕 स्वर्गद्वारी मन्दिर
        </Title>
        <Subtitle>
          पवित्रता, आस्था र आध्यात्मिकताको केन्द्र
        </Subtitle>

        <Grid>
          {/* Location & Address */}
          <InfoCard
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3><MapPin size={24} /> स्थान (Location)</h3>
            <div className="info-row">
              <span className="label">देश (Country):</span>
              <span className="value">नेपाल (Nepal)</span>
            </div>
            <div className="info-row">
              <span className="label">प्रदेश (Province):</span>
              <span className="value">लुम्बिनी प्रदेश (Lumbini Province)</span>
            </div>
            <div className="info-row">
              <span className="label">जिल्ला (District):</span>
              <span className="value">प्युठान (Pyuthan)</span>
            </div>
            <div className="info-row">
              <span className="label">नगरपालिका:</span>
              <span className="value">स्वर्गद्वारी नगरपालिका</span>
            </div>
            <div className="info-row">
              <span className="label">उचाई (Altitude):</span>
              <span className="value">२,३०० मिटर (७,५४५ फिट)</span>
            </div>
            <div className="info-row">
              <span className="label">क्षेत्रफल:</span>
              <span className="value">लगभग ५० रोपनी</span>
            </div>
          </InfoCard>

          {/* Temple Timings */}
          <InfoCard
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3><Clock size={24} /> समय तालिका (Timings)</h3>
            <div className="info-row">
              <span className="label">खुल्ने समय:</span>
              <span className="value">बिहान ४:०० बजे</span>
            </div>
            <div className="info-row">
              <span className="label">बन्द हुने समय:</span>
              <span className="value">राति ८:०० बजे</span>
            </div>
            <div className="info-row">
              <span className="label">मंगल आरती:</span>
              <span className="value">बिहान ६:०० बजे</span>
            </div>
            <div className="info-row">
              <span className="label">साँझ आरती:</span>
              <span className="value">बेलुकी ६:०० बजे</span>
            </div>
            <div className="info-row">
              <span className="label">विशेष पूजा:</span>
              <span className="value">पूर्व व्यवस्था अनुसार</span>
            </div>
          </InfoCard>

          {/* Pujari & Management */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3><Users size={24} /> पुजारी तथा व्यवस्थापन</h3>
            <div className="info-row">
              <span className="label">मुख्य पुजारी:</span>
              <span className="value">पण्डित रामप्रसाद भट्ट</span>
            </div>
            <div className="info-row">
              <span className="label">सहायक पुजारी:</span>
              <span className="value">कृष्णप्रसाद अधिकारी</span>
            </div>
            <div className="info-row">
              <span className="label">मन्दिर सचिव:</span>
              <span className="value">हरिहर पौडेल</span>
            </div>
            <div className="info-row">
              <span className="label">व्यवस्थापन समिति:</span>
              <span className="value">स्वर्गद्वारी मन्दिर विकास समिति</span>
            </div>
            <div className="info-row">
              <span className="label">पुजारी संख्या:</span>
              <span className="value">१२ जना (नियमित)</span>
            </div>
          </InfoCard>
        </Grid>

        <Grid>
          {/* Culture & Tradition */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3><Landmark size={24} /> संस्कृति र परम्परा</h3>
            <div className="info-row">
              <span className="label">देवता:</span>
              <span className="value">भगवान शिव (महाप्रभु)</span>
            </div>
            <div className="info-row">
              <span className="label">पूजा विधि:</span>
              <span className="value">बैदिक शैलीमा रुद्र पूजा</span>
            </div>
            <div className="info-row">
              <span className="label">भजन संध्या:</span>
              <span className="value">प्रत्येक साँझ भजन</span>
            </div>
            <div className="info-row">
              <span className="label">मुख्य पर्वहरु:</span>
              <span className="value">महाशिवरात्रि, बाला चतुर्दशी</span>
            </div>
            <div className="info-row">
              <span className="label">विशेष अनुष्ठान:</span>
              <span className="value">रुद्राभिषेक, लक्ष्मी पूजा</span>
            </div>
          </InfoCard>

          {/* Prasad & Offering */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h3><Gift size={24} /> प्रसाद र पूजा सामाग्री</h3>
            <div className="info-row">
              <span className="label">विशेष प्रसाद:</span>
              <span className="value">लड्डु, पेडा, हलवा</span>
            </div>
            <div className="info-row">
              <span className="label">पूजा सामाग्री:</span>
              <span className="value">बेलपत्र, धतुरो, चन्दन</span>
            </div>
            <div className="info-row">
              <span className="label">जल चढाउने:</span>
              <span className="value">दूध, जल, मह, दही</span>
            </div>
            <div className="info-row">
              <span className="label">भोग लाग्ने:</span>
              <span className="value">पूरी, साग, खीर, फलफुल</span>
            </div>
            <div className="info-row">
              <span className="label">प्रसाद मुल्य:</span>
              <span className="value">निःशुल्क</span>
            </div>
          </InfoCard>

          {/* Language (Bhasha) */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h3><Languages size={24} /> भाषा र मन्त्र</h3>
            <div className="info-row">
              <span className="label">मुख्य भाषा:</span>
              <span className="value">नेपाली, संस्कृत</span>
            </div>
            <div className="info-row">
              <span className="label">मन्त्र उच्चारण:</span>
              <span className="value">ॐ नमः शिवाय</span>
            </div>
            <div className="info-row">
              <span className="label">रुद्र मन्त्र:</span>
              <span className="value">ॐ नमो भगवते रुद्राय</span>
            </div>
            <div className="info-row">
              <span className="label">मृत्युंजय मन्त्र:</span>
              <span className="value">ॐ त्र्यम्बकम् यजामहे</span>
            </div>
            <div className="info-row">
              <span className="label">पुजा पाठ भाषा:</span>
              <span className="value">संस्कृत, नेपाली</span>
            </div>
          </InfoCard>
        </Grid>

        <Grid>
          {/* Meals (Tehako Khana) */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <h3><Utensils size={24} /> भोजन व्यवस्था (खाना)</h3>
            <div className="info-row">
              <span className="label">भोजन प्रकार:</span>
              <span className="value">शुद्ध शाकाहारी</span>
            </div>
            <div className="info-row">
              <span className="label">दैनिक भोजन:</span>
              <span className="value">दाल भात, तरकारी, अचार</span>
            </div>
            <div className="info-row">
              <span className="label">विशेष पर्वमा:</span>
              <span className="value">हलवा, पुरी, खीर</span>
            </div>
            <div className="info-row">
              <span className="label">भोजन समय:</span>
              <span className="value">दिउसो १२:०० - १:०० बजे</span>
            </div>
            <div className="info-row">
              <span className="label">भोजन मुल्य:</span>
              <span className="value">रु. १५० प्रति व्यक्ति</span>
            </div>
          </InfoCard>

          {/* View (Teha bat dekhiye) */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h3><Eye size={24} /> मन्दिरबाट देखिने दृश्य</h3>
            <div className="info-row">
              <span className="label">हिमालय श्रृंखला:</span>
              <span className="value">धौलागिरी, अन्नपूर्णा, मनास्लु</span>
            </div>
            <div className="info-row">
              <span className="label">सूर्योदय दृश्य:</span>
              <span className="value">मनमोहक (बिहान ६:००)</span>
            </div>
            <div className="info-row">
              <span className="label">सूर्यास्त दृश्य:</span>
              <span className="value">अति रमणीय</span>
            </div>
            <div className="info-row">
              <span className="label">हरियाली:</span>
              <span className="value">घना जंगल, रुखहरु</span>
            </div>
            <div className="info-row">
              <span className="label">त्रिवेणी नदी:</span>
              <span className="value">दुइ दिनको पैदल दुरी</span>
            </div>
          </InfoCard>

          {/* Gaushala (Cow Shelter) */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h3><Heart size={24} /> गौशाला</h3>
            <div className="info-row">
              <span className="label">गाई संख्या:</span>
              <span className="value">५00 + गौहरु</span>
            </div>
            <div className="info-row">
              <span className="label">व्यवस्थापन:</span>
              <span className="value">गौ सेवा केन्द्र</span>
            </div>
            <div className="info-row">
              <span className="label">गोबर प्रयोग:</span>
              <span className="value">जैविक मल, दीप बत्ती</span>
            </div>
            <div className="info-row">
              <span className="label">भक्तजनको सेवा:</span>
              <span className="value">गौघास, पानी</span>
            </div>
            <div className="info-row">
              <span className="label">दान व्यवस्था:</span>
              <span className="value">गौ सेवा कोष</span>
            </div>
          </InfoCard>
        </Grid>

        <Grid>
          {/* Natural Beauty */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <h3><Trees size={24} /> प्राकृतिक सौन्दर्य</h3>
            <div className="info-row">
              <span className="label">वनस्पति:</span>
              <span className="value">खस्रु, सल्ला, देवदारु</span>
            </div>
            <div className="info-row">
              <span className="label">फूलहरु:</span>
              <span className="value">गुराँस, सयपत्री</span>
            </div>
            <div className="info-row">
              <span className="label">चराचुरुङ्गी:</span>
              <span className="value">दानफ, रैथाने चरा</span>
            </div>
            <div className="info-row">
              <span className="label">हावा:</span>
              <span className="value">शुद्ध र ताजा</span>
            </div>
          </InfoCard>

          {/* Festivals Special */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <h3><CalendarDays size={24} /> प्रमुख पर्व र मेला</h3>
            <div className="info-row">
              <span className="label">महाशिवरात्रि:</span>
              <span className="value">फागुन - १,००,०००+ भक्तजन</span>
            </div>
            <div className="info-row">
              <span className="label">बाला चतुर्दशी:</span>
              <span className="value">मंसिर - २५,०००+ भक्तजन</span>
            </div>
            <div className="info-row">
              <span className="label">साउन सोमबार:</span>
              <span className="value">साउन - १०,०००+ सोमबार</span>
            </div>
            <div className="info-row">
              <span className="label">बैशाख पूर्णिमा:</span>
              <span className="value">बैशाख - ५०,०००+ भक्तजन</span>
            </div>
          </InfoCard>

          {/* Facilities */}
          <InfoCard
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <h3><Shield size={24} /> सुविधाहरु (Facilities)</h3>
            <div className="info-row">
              <span className="label">पार्किङ:</span>
              <span className="value">बस सहितको पार्किङ</span>
            </div>
            <div className="info-row">
              <span className="label">धर्मशाला:</span>
              <span className="value">रु. ५०० - ३,००० प्रति रात</span>
            </div>
            <div className="info-row">
              <span className="label">गेस्ट हाउस:</span>
              <span className="value">रु. २,००० प्रति रात</span>
            </div>
            <div className="info-row">
              <span className="label">पिउने पानी:</span>
              <span className="value">सफा धारा पानी</span>
            </div>
            <div className="info-row">
              <span className="label">प्राथमिक उपचार:</span>
              <span className="value">उपलब्ध (फोकल्ड)</span>
            </div>
          </InfoCard>
        </Grid>

        {/* History Full Section */}
        <FullWidthCard
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.3 }}
        >
          <h3><Landmark size={24} /> पूरा इतिहास (Complete History)</h3>
          <p>
            <strong>स्वर्गद्वारी मन्दिर</strong> प्युठान जिल्लाको एक अत्यन्त पवित्र तीर्थस्थल हो। 
            यो मन्दिर भगवान शिवलाई समर्पित छ। करिब १०० भन्दा बढी वर्ष पहिले महान सन्त 
            <strong> स्वामी कृपाशरणन्द</strong>ले यस मन्दिरको स्थापना गरेका थिए।
          </p>
          <p>
            स्वामी कृपाशरणन्द एक महान योगी र आध्यात्मिक गुरु थिए। उनले यहाँ धेरै वर्षसम्म 
            कठोर तपस्या गरी आध्यात्मिकता को उच्च शिखरमा पुगेका थिए। यही ठाउँमा उनी महासमाधिमा 
            बसेको विश्वास गरिन्छ।
          </p>
          <p>
            मन्दिरको नाम <strong>"स्वर्गद्वारी"</strong> को अर्थ "स्वर्गको ढोका" हो। भनिन्छ कि 
            यहाँ आएर सत्यनिष्ठा पूर्वक पूजा गर्ने व्यक्तिलाई स्वर्गको मार्ग खुल्छ। यस स्थानलाई 
            बैकुण्ठ धामको रुपमा पनि लिइन्छ।
          </p>
          <p>
            मन्दिरको वास्तुकला नेपाली र भारतीय शैलीको मिश्रण हो। ढुंगा काटेर बनाइएको यस मन्दिरमा 
            भगवान शिवको पवित्र शिवलिंग स्थापित छ। मन्दिरको वरपर रहेको गुफामा स्वामी कृपाशरणन्दले 
            ध्यान गरेको मानिन्छ।
          </p>
        </FullWidthCard>

        {/* How to Reach */}
        <FullWidthCard
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <h3><MapPin size={24} /> कसरी पुगिने? (How to Reach)</h3>
          <p>
            <strong>बस मार्ग:</strong> काठमाडौंबाट प्युठान जिल्लाको लागि बस (१२-१४ घन्टा, रु. 2100-2500)।
            प्युठानबाट स्वर्गद्वारीको लागि स्थानिय बस वा जिप (१ घन्टा, रु. २००-३००)।
          </p>
          <p>
            <strong>हवाई मार्ग:</strong> नेपालगन्ज विमानस्थलमा उडान (१ घन्टा, रु. ४,०००-६,०००), 
            त्यहाँबाट जिप (7 घन्टा, रु. 1000-17000)।
          </p>
          <p>
            <strong>पैदल मार्ग:</strong> स्वास्थ्यप्रेमीहरुको लागि जंगल भएर 2 घन्टा 15 minute पैदल यात्रा।
          </p>
        </FullWidthCard>
      </Container>
    </DetailsSection>
  );
}

export default TempleDetails;
