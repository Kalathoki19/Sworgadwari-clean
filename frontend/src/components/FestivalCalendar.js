
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const CalendarSection = styled.section`
  padding: 80px 5%;
  background: linear-gradient(135deg, #0f0e0d, #1a1510);
  color: white;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #d4af37;
`;

const YearBadge = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  .year {
    display: inline-block;
    background: linear-gradient(135deg, #d4af37, #b8860b);
    padding: 0.5rem 2rem;
    border-radius: 50px;
    font-size: 1.5rem;
    font-weight: bold;
    color: #1a1510;
  }
`;

const Subtitle = styled.p`
  text-align: center;
  color: #ccc;
  margin-bottom: 3rem;
  font-size: 1rem;
`;

const MonthSection = styled.div`
  margin-bottom: 3rem;
  background: rgba(255,255,255,0.05);
  border-radius: 20px;
  overflow: hidden;
`;

const MonthHeader = styled.div`
  background: linear-gradient(135deg, #d4af37, #b8860b);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  
  h3 {
    color: #1a1510;
    font-size: 1.3rem;
    margin: 0;
  }
`;

const FestivalList = styled.div`
  padding: 0;
`;

const FestivalItem = styled.div`
  padding: 1.2rem 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  transition: 0.3s;
  
  &:hover {
    background: rgba(255,255,255,0.08);
  }
  
  .festival-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 0.8rem;
  }
  
  .festival-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #d4af37;
  }
  
  .festival-date {
    color: #aaa;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .festival-desc {
    font-size: 0.85rem;
    color: #ccc;
    line-height: 1.5;
    margin-bottom: 0.5rem;
  }
  
  .festival-details {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    font-size: 0.75rem;
    color: #888;
    margin-top: 0.5rem;
  }
  
  .badge {
    display: inline-block;
    padding: 0.2rem 0.6rem;
    border-radius: 15px;
    font-size: 0.7rem;
    margin-right: 0.5rem;
    
    &.major {
      background: #d4af37;
      color: #1a1510;
    }
    
    &.important {
      background: #ff9800;
      color: #1a1510;
    }
    
    &.weekly {
      background: #2196f3;
      color: white;
    }
    
    &.special {
      background: #9c27b0;
      color: white;
    }
  }
`;

const Countdown = styled.span`
  background: rgba(212,175,55,0.2);
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.75rem;
  color: #d4af37;
`;

// Corrected: Maghe Sankranti in MAGH month (not Poush)
const festivals2083 = [
  // Baisakh 2083 (April-May 2026)
  { 
    name: "नेपाली नयाँ वर्ष २०८३",
    dateAD: "2026-04-14",
    dateBS: "२०८३-०१-०१",
    nepaliDate: "बैशाख १ गते",
    displayDate: "बैशाख १",
    month: "बैशाख",
    type: "special",
    description: "नयाँ वर्षको अवसरमा विशेष पूजा र आशीर्वाद।",
    activities: "विशेष पूजा, आशीर्वाद, प्रसाद",
    timing: "बिहान ५:०० देखि",
    crowd: "१५,०००+"
  },
  { 
    name: "बैशाख पूर्णिमा (बुद्ध जयन्ती)",
    dateAD: "2026-05-01",
    dateBS: "२०८३-०१-२९",
    nepaliDate: "बैशाख २९ गते",
    displayDate: "बैशाख २९",
    month: "बैशाख",
    type: "major",
    description: "बुद्ध जयन्ती - विशेष पूजा र भजन संध्या।",
    activities: "विशेष पूजा, भजन, प्रसाद, ध्यान",
    timing: "बिहान ४:०० - राति ८:००",
    crowd: "५०,०००+"
  },

  // Jestha 2083
  { 
    name: "एकादशी व्रत",
    dateAD: "2026-05-27",
    dateBS: "२०८३-०२-११",
    nepaliDate: "जेष्ठ ११ गते",
    displayDate: "जेष्ठ ११",
    month: "जेष्ठ",
    type: "monthly",
    description: "पवित्र एकादशी व्रत। विष्णु सहस्रनाम जाप।",
    activities: "व्रत, पूजा, भजन",
    timing: "बिहान ५:०० - साँझ ७:००",
    crowd: "३,०००+"
  },

  // Ashadh 2083
  { 
    name: "हरि शयनी एकादशी",
    dateAD: "2026-06-25",
    dateBS: "२०८३-०३-२२",
    nepaliDate: "आषाढ २२ गते",
    displayDate: "आषाढ २२",
    month: "आषाढ",
    type: "important",
    description: "भगवान विष्णुको योग निद्रा सुरु हुने दिन।",
    activities: "व्रत, विष्णु पूजा, भजन",
    timing: "बिहान ५:०० - राति ८:००",
    crowd: "५,०००+"
  },
  { 
    name: "गुरु पूर्णिमा",
    dateAD: "2026-06-29",
    dateBS: "२०८३-०३-२६",
    nepaliDate: "आषाढ २६ गते",
    displayDate: "आषाढ २६",
    month: "आषाढ",
    type: "special",
    description: "गुरुको सम्मान। स्वामी कृपाशरणन्दको स्मरण।",
    activities: "गुरु पूजा, प्रवचन, ध्यान",
    timing: "बिहान ६:०० - साँझ ८:००",
    crowd: "८,०००+"
  },

  // Shrawan 2083
  { 
    name: "साउन सोमबार (पहिलो)",
    dateAD: "2026-07-20",
    dateBS: "२०८३-०४-०७",
    nepaliDate: "साउन ७ गते",
    displayDate: "साउन ७",
    month: "श्रावण",
    type: "major",
    description: "साउन महिनाको पहिलो सोमबार। शिवजीको विशेष पूजा।",
    activities: "जलाभिषेक, रुद्र पूजा, मन्त्र जाप",
    timing: "बिहान ४:०० - राति ८:००",
    crowd: "१५,०००+"
  },
  { 
    name: "साउन सोमबार (सबै)",
    dateAD: "weekly",
    dateBS: "साउन महिनाका सबै सोमबार",
    nepaliDate: "साउन ७,१४,२१,२८",
    displayDate: "साउनका सोमबार",
    month: "श्रावण",
    type: "monthly",
    description: "साउनमा हरेक सोमबार विशेष शिव पूजा।",
    activities: "जलाभिषेक, रुद्र पूजा",
    timing: "बिहान ४:०० - राति ८:००",
    crowd: "१०,०००+ प्रति सोमबार"
  },
  { 
    name: "जनै पूर्णिमा (रक्षा बन्धन)",
    dateAD: "2026-08-28",
    dateBS: "२०८३-०४-२१",
    nepaliDate: "साउन २१ गते",
    displayDate: "साउन २१",
    month: "श्रावण",
    type: "major",
    description: "जनै फेर्ने र रक्षाबन्धन बाँध्ने दिन।",
    activities: "जनै फेर्ने, रक्षाबन्धन, पूजा",
    timing: "बिहान ४:०० - साँझ ८:००",
    crowd: "२०,०००+"
  },

  // Bhadau 2083
  { 
    name: "कृष्ण जन्माष्टमी",
    dateAD: "2026-09-05",
    dateBS: "२०८३-०५-२०",
    nepaliDate: "भदौ २० गते",
    displayDate: "भदौ २०",
    month: "भाद्र",
    type: "special",
    description: "श्रीकृष्णको जन्मोत्सव।",
    activities: "पूजा, भजन, प्रसाद",
    timing: "राति ८:०० - बिहान ४:००",
    crowd: "१०,०००+"
  },
  { 
    name: "गोकर्ण औंसी (बुवाको मुख हेर्ने)",
    dateAD: "2026-09-10",
    dateBS: "२०८३-०५-२६",
    nepaliDate: "भदौ २६ गते",
    displayDate: "भदौ २६",
    month: "भाद्र",
    type: "important",
    description: "पितृको सम्मान र बुवाको मुख हेर्ने दिन।",
    activities: "पितृ पूजा, तर्पण, दान",
    timing: "बिहान ५:०० - साँझ ६:००",
    crowd: "५,०००+"
  },
  { 
    name: "हरितालिका तीज",
    dateAD: "2026-09-15",
    dateBS: "२०८३-०५-३०",
    nepaliDate: "भदौ ३० गते",
    displayDate: "भदौ ३०",
    month: "भाद्र",
    type: "special",
    description: "महिलाहरूको ठूलो चाड।",
    activities: "तीज पूजा, व्रत, नाचगान",
    timing: "बिहान ४:०० - साँझ ८:००",
    crowd: "२०,०००+"
  },

  // Ashwin 2083
  { 
    name: "दशैं (घटस्थापना)",
    dateAD: "2026-10-10",
    dateBS: "२०८३-०६-२४",
    nepaliDate: "असोज २४ गते",
    displayDate: "असोज २४",
    month: "आश्विन",
    type: "major",
    description: "दशैं सुरु - जमरा राख्ने दिन।",
    activities: "घटस्थापना, जमरा, पूजा",
    timing: "बिहान ६:०० - साँझ ७:००",
    crowd: "१०,०००+"
  },
  { 
    name: "फूलपाती",
    dateAD: "2026-10-19",
    dateBS: "२०८३-०६-३२",
    nepaliDate: "असोज ३२ गते",
    displayDate: "असोज ३२",
    month: "आश्विन",
    type: "special",
    description: "दशैंको सातौं दिन।",
    activities: "फूलपाती, सामूहिक पूजा",
    timing: "बिहान ८:०० - साँझ ६:००",
    crowd: "१५,०००+"
  },
  { 
    name: "दशैं (टीका)",
    dateAD: "2026-10-23",
    dateBS: "२०८३-०६-३६",
    nepaliDate: "असोज ३६ गते",
    displayDate: "असोज ३६",
    month: "आश्विन",
    type: "major",
    description: "दशैंको टीका। ठूलो भीड।",
    activities: "टीका, जमरा, प्रसाद",
    timing: "बिहान ९:०० - साँझ ५:००",
    crowd: "४०,०००+"
  },

  // Kartik 2083
  { 
    name: "कार्तिक लक्ष्मी पूजा",
    dateAD: "2026-11-03",
    dateBS: "२०८३-०७-१७",
    nepaliDate: "कार्तिक १७ गते",
    displayDate: "कार्तिक १७",
    month: "कार्तिक",
    type: "major",
    description: "दियोले मन्दिर सजाइन्छ। विशेष आरती।",
    activities: "लक्ष्मी पूजा, दीप दान, आरती",
    timing: "बेलुकी ६:०० - राति ९:००",
    crowd: "३०,०००+"
  },
  { 
    name: "छठ पर्व",
    dateAD: "2026-11-11",
    dateBS: "२०८३-०७-२५",
    nepaliDate: "कार्तिक २५ गते",
    displayDate: "कार्तिक २५",
    month: "कार्तिक",
    type: "special",
    description: "सूर्य देवताको पूजा।",
    activities: "छठ पूजा, अर्घ्य, भजन",
    timing: "बिहान ४:०० - साँझ ६:००",
    crowd: "१०,०००+"
  },

  // Mangsir 2083
  { 
    name: "बाला चतुर्दशी",
    dateAD: "2026-12-07",
    dateBS: "२०८३-०८-२१",
    nepaliDate: "मंसिर २१ गते",
    displayDate: "मंसिर २१",
    month: "मंसिर",
    type: "major",
    description: "पितृको मुक्तिको लागि सातु चढाइन्छ।",
    activities: "पितृ पूजा, सातु चढाउने, दीप दान",
    timing: "बिहान ४:०० - साँझ ६:००",
    crowd: "२५,०००+"
  },

  // Poush 2083 (No major festivals, only regular poojas)
  // (पौष महिनामा कुनै विशेष पर्व छैन)


  { 
    name: "माघे संक्रान्ति",
    dateAD: "2027-01-14",
    dateBS: "२०८३-१०-०१",
    nepaliDate: "माघ १ गते",
    displayDate: "माघ १",
    month: "माघ",
    type: "special",
    description: "तरुल, घ्यू, चाकु र तिलको लड्डू वितरण।",
    activities: "संक्रान्ति पूजा, पवित्र स्नान, प्रसाद",
    timing: "बिहान ५:०० - साँझ ७:००",
    crowd: "१२,०००+"
  },
  { 
    name: "वसन्त पञ्चमी (सरस्वती पूजा)",
    dateAD: "2027-02-11",
    dateBS: "२०८३-१०-२९",
    nepaliDate: "माघ २९ गते",
    displayDate: "माघ २९",
    month: "माघ",
    type: "special",
    description: "विद्या र बुद्धिको देवी सरस्वतीको पूजा।",
    activities: "सरस्वती पूजा, आरती, प्रसाद",
    timing: "बिहान ६:०० - साँझ ७:००",
    crowd: "८,०००+"
  },

  // Falgun 2083
  { 
    name: "महाशिवरात्रि मेला",
    dateAD: "2027-03-05",
    dateBS: "२०८३-११-२२",
    nepaliDate: "फाल्गुण २२ गते",
    displayDate: "फाल्गुण २२",
    month: "फाल्गुन",
    type: "major",
    description: "स्वर्गद्वारीको सबैभन्दा ठूलो पर्व। रातभर जाग्राम।",
    activities: "जाग्राम, रुद्र पूजा, मेला, भण्डारा",
    timing: "बिहान ४:०० - भोलिपल्ट बिहान ८:००",
    crowd: "१,००,०००+"
  },
  { 
    name: "होली (फागु पूर्णिमा)",
    dateAD: "2027-03-22",
    dateBS: "२०८३-११-३९",
    nepaliDate: "फाल्गुण ३९ गते",
    displayDate: "फाल्गुण ३९",
    month: "फाल्गुन",
    type: "special",
    description: "रंगको चाड। अबिर र रंगको खेल।",
    activities: "होली पूजा, रंग खेल, भजन",
    timing: "बिहान ९:०० - साँझ ५:००",
    crowd: "१०,०००+"
  },

  // Weekly Poojas
  { 
    name: "सोमबार - शिव पूजा",
    dateAD: "weekly",
    dateBS: "हरेक सोमबार",
    nepaliDate: "प्रत्येक सोमबार",
    displayDate: "साप्ताहिक",
    month: "weekly",
    type: "weekly",
    description: "प्रत्येक सोमबार भगवान शिवको विशेष पूजा।",
    activities: "जलाभिषेक, रुद्र पूजा",
    timing: "बिहान ६:०० - साँझ ८:००",
    crowd: "१,५००+"
  },
  { 
    name: "मंगलबार - दुर्गा पूजा",
    dateAD: "weekly",
    dateBS: "हरेक मंगलबार",
    nepaliDate: "प्रत्येक मंगलबार",
    displayDate: "साप्ताहिक",
    month: "weekly",
    type: "weekly",
    description: "देवी दुर्गाको विशेष पूजा।",
    activities: "देवी पूजा, चण्डी पाठ",
    timing: "बिहान ६:०० - साँझ ८:००",
    crowd: "१,०००+"
  },
  { 
    name: "शनिबार - शनि देव पूजा",
    dateAD: "weekly",
    dateBS: "हरेक शनिबार",
    nepaliDate: "प्रत्येक शनिबार",
    displayDate: "साप्ताहिक",
    month: "weekly",
    type: "weekly",
    description: "शनि देवको विशेष पूजा। तेल अभिषेक।",
    activities: "शनि पूजा, तेल अभिषेक",
    timing: "बिहान ६:०० - साँझ ८:००",
    crowd: "२,०००+"
  }
];

function FestivalCalendar() {
  const [expandedMonths, setExpandedMonths] = useState({});
  const [countdowns, setCountdowns] = useState({});
  const [groupedFestivals, setGroupedFestivals] = useState([]);

  useEffect(() => {
    calculateCountdowns();
    groupByMonth();
    const interval = setInterval(calculateCountdowns, 86400000);
    return () => clearInterval(interval);
  }, []);

  const calculateCountdowns = () => {
    const now = new Date();
    const newCountdowns = {};
    
    festivals2083.forEach((festival, index) => {
      if (festival.dateAD !== 'weekly') {
        const festDate = new Date(festival.dateAD);
        const diffTime = festDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 0) {
          newCountdowns[index] = `${diffDays} दिन बाँकी`;
        } else if (diffDays === 0) {
          newCountdowns[index] = "🎉 आज! 🎉";
        } else {
          newCountdowns[index] = "बितिसक्यो";
        }
      } else {
        newCountdowns[index] = "प्रत्येक हप्ता";
      }
    });
    
    setCountdowns(newCountdowns);
  };

  const groupByMonth = () => {
    const monthOrder = ["बैशाख", "जेष्ठ", "आषाढ", "श्रावण", "भाद्र", "आश्विन", "कार्तिक", "मंसिर", "पौष", "माघ", "फाल्गुन"];
    
    const grouped = monthOrder.map(month => ({
      name: month,
      festivals: festivals2083.filter(f => f.month === month)
    })).filter(m => m.festivals.length > 0);
    
    setGroupedFestivals(grouped);
    
    const expanded = {};
    grouped.forEach((_, i) => {
      expanded[i] = i === 0;
    });
    setExpandedMonths(expanded);
  };

  const toggleMonth = (index) => {
    setExpandedMonths(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getTypeBadge = (type) => {
    const badges = {
      major: { class: 'major', text: ' मुख्य पर्व' },
      important: { class: 'important', text: ' महत्वपूर्ण' },
      monthly: { class: 'important', text: 'मासिक' },
      weekly: { class: 'weekly', text: ' साप्ताहिक' },
      special: { class: 'special', text: ' विशेष' }
    };
    return badges[type] || badges.important;
  };

  return (
    <CalendarSection id="festivals">
      <Container>
        <Title
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
           स्वर्गद्वारी मन्दिर
        </Title>
        <YearBadge>
          <div className="year">वार्षिक पात्रो २०८३</div>
        </YearBadge>
        <Subtitle>
          सम्पूर्ण पर्व, मेला र विशेष कार्यक्रमहरू
        </Subtitle>

        {groupedFestivals.map((month, monthIndex) => (
          <MonthSection key={monthIndex}>
            <MonthHeader onClick={() => toggleMonth(monthIndex)}>
              <div>
                <h3> {month.name} महिना</h3>
              </div>
              <div>{expandedMonths[monthIndex] ? '' : ''}</div>
            </MonthHeader>
            
            {expandedMonths[monthIndex] && (
              <FestivalList>
                {month.festivals.map((festival, fIndex) => {
                  const globalIndex = festivals2083.findIndex(f => f.name === festival.name);
                  return (
                    <FestivalItem key={fIndex}>
                      <div className="festival-header">
                        <div>
                          <span className="festival-name">
                            {festival.name}
                          </span>
                          <span className={`badge ${getTypeBadge(festival.type).class}`} style={{ marginLeft: '0.8rem' }}>
                            {getTypeBadge(festival.type).text}
                          </span>
                        </div>
                        <div className="festival-date">
                          <Calendar size={14} />
                          {festival.displayDate}
                          {countdowns[globalIndex] && countdowns[globalIndex] !== 'प्रत्येक हप्ता' && (
                            <Countdown>{countdowns[globalIndex]}</Countdown>
                          )}
                        </div>
                      </div>
                      <div className="festival-desc">{festival.description}</div>
                      <div className="festival-details">
                        <span> {festival.timing}</span>
                        <span> {festival.crowd} भक्तजन</span>
                        <span> {festival.activities}</span>
                      </div>
                    </FestivalItem>
                  );
                })}
              </FestivalList>
            )}
          </MonthSection>
        ))}
      </Container>
    </CalendarSection>
  );
}

export default FestivalCalendar;
