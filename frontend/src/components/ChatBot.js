import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Minimize2, Sparkles } from 'lucide-react';
import axios from 'axios';

const CHATBOT_API_URL = process.env.REACT_APP_CHATBOT_API_URL || (
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:5002/chat'
    : 'https://sworgadwari-mahaprabhu.onrender.com/chat'
);

// UI Components
const ChatButton = styled(motion.button)`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #b8860b, #ffd700);
  border: none;
  color: white;
  cursor: pointer;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 20px rgba(0,0,0,0.2);
  &:hover {
    transform: scale(1.1);
  }
`;

const ChatWindow = styled(motion.div)`
  position: fixed;
  bottom: 100px;
  right: 30px;
  width: 400px;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 1000;
  @media (max-width: 768px) {
    width: auto;
    max-width: 100%;
    right: 1rem;
    left: 1rem;
    bottom: 1rem;
    height: min(600px, calc(100dvh - 2rem));
    border-radius: 16px;
  }
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #b8860b, #ffd700);
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  h3 {
    margin: 0;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ai-badge {
    background: rgba(255,255,255,0.2);
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 0.7rem;
  }
  button {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
  }

  @media (max-width: 480px) {
    padding: 12px;

    h3 {
      gap: 6px;
      font-size: 0.95rem;
      flex-wrap: wrap;
    }

    .ai-badge {
      display: none;
    }
  }
`;

const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  background: #f5f5f5;

  @media (max-width: 480px) {
    padding: 12px;
    gap: 10px;
  }
`;

const Message = styled.div`
  display: flex;
  gap: 10px;
  justify-content: ${props => props.isUser ? 'flex-end' : 'flex-start'};
  .avatar {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    background: ${props => props.isUser ? '#b8860b' : '#10b981'};
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
  .content {
    max-width: min(80%, 32rem);
    padding: 12px 16px;
    border-radius: 18px;
    background: ${props => props.isUser ? '#b8860b' : 'white'};
    color: ${props => props.isUser ? 'white' : '#333'};
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    line-height: 1.6;
    white-space: pre-wrap;
  }
`;

const InputArea = styled.div`
  padding: 15px;
  background: white;
  border-top: 1px solid #eee;
  display: flex;
  gap: 10px;
  min-width: 0;
  input {
    flex: 1;
    min-width: 0;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 25px;
    outline: none;
    font-size: 0.9rem;
    &:focus {
      border-color: #b8860b;
    }
  }
  button {
    background: linear-gradient(135deg, #b8860b, #ffd700);
    border: none;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    &:disabled {
      opacity: 0.5;
    }
  }
`;

const TypingIndicator = styled.div`
  display: flex;
  gap: 5px;
  padding: 12px 16px;
  background: white;
  border-radius: 18px;
  width: fit-content;
  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #999;
    animation: bounce 1.4s infinite;
  }
  @keyframes bounce {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-10px); }
  }
`;

// Mode Badge Component
const ModeBadge = styled.span`
  background: ${props => props.mode === 'priest' ? '#8B0000' : '#2E7D32'};
  font-size: 0.6rem;
  padding: 2px 8px;
  border-radius: 20px;
  margin-left: 8px;
`;

// Main ChatBot Component
function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('normal');
  const [messages, setMessages] = useState([

  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;

    const userCommand = inputText.toLowerCase();
    
    // Check for mode switch commands
    if (userCommand === '/priest' || userCommand === '/normal') {
      setInputText("");
      
      // Add user message to chat
      const userMessage = { text: inputText, isUser: true, time: new Date() };
      setMessages(prev => [...prev, userMessage]);
      
      try {
        const response = await axios.post(CHATBOT_API_URL, {
          message: userCommand
        });
        const botMessage = { text: response.data.reply, isUser: false, time: new Date() };
        setMessages(prev => [...prev, botMessage]);
        
        // Update local mode state
        if (userCommand === '/priest') setMode('priest');
        if (userCommand === '/normal') setMode('normal');
      } catch (error) {
        console.error('Mode switch error:', error);
        const fallbackMsg = userCommand === '/priest' 
          ? " **Priest Mode Activated!** अब म पंडित भाषामा जवाफ दिनेछु। ॐ नमः शिवाय। "
          : " **Normal Mode Activated!** I'll now respond as a regular assistant. Type '/priest' for Pandit mode.";
        setMessages(prev => [...prev, { text: fallbackMsg, isUser: false, time: new Date() }]);
        setMode(userCommand === '/priest' ? 'priest' : 'normal');
      }
      return;
    }

    // Normal message handling
    const userMessage = { text: inputText, isUser: true, time: new Date() };
    setMessages(prev => [...prev, userMessage]);
    const userQuestion = inputText;
    setInputText("");
    setIsTyping(true);

    try {
      // Try AI Server first
      let aiResponse = "";
      let useFallback = false;

      try {
        const response = await axios.post(CHATBOT_API_URL, {
          message: userQuestion
        });
        aiResponse = response.data.reply;
        if (!aiResponse || aiResponse.includes("error") || aiResponse.length < 5) {
          useFallback = true;
        }
      } catch (serverError) {
        console.log("AI Server not running, using fallback");
        useFallback = true;
      }

      if (useFallback) {
        // Fallback: Basic Q&A (if server not running)
        const q = userQuestion.toLowerCase();
        
        if (mode === 'priest') {
          if (q.includes('sworgadwari') || q.includes('temple')) {
            aiResponse = " श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद। यो पवित्र धाम प्युठान जिल्ला, लुम्बिनी प्रदेश, नेपालमा अवस्थित छ। यहाँ भगवान शिवको भव्य मन्दिर छ। ॐ नमः शिवाय! जय स्वर्गद्वारी महाप्रभु 🕉️";
          } else if (q.includes('time') || q.includes('खुल्ने')) {
            aiResponse = " श्री स्वर्गद्वारी महाप्र�ुको आशीर्वाद। मन्दिर बिहान ४ बजे देखि राति ८ बजेसम्म खुल्छ। आरती बिहान ६ बजे र साँझ ६ बजे। ॐ नमः शिवाय। 🕉️";
          } else {
            aiResponse = `🙏 श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद। तपाईंको प्रश्न "${userQuestion}" को बारेमा। कृपया मन्दिरको स्थान, समय, इतिहास, पूजा मूल्य, वा चाडपर्व बारे सोध्नुहोस्। जय स्वर्गद्वारी महाप्रभु 🕉️`;
          }
        } else {
          // Normal mode fallback
          if (q.includes('sworgadwari') || q.includes('temple')) {
            aiResponse = " Sworgadwari Temple is a sacred Hindu temple located in Pyuthan district, Lumbini Province, Nepal. It is dedicated to Lord Shiva and was established over 100 years ago by Swami Kripasharananda. The temple opens from 4 AM to 8 PM, with Aarti at 6 AM and 6 PM. 🙏";
          } else if (q.includes('time') || q.includes('hour')) {
            aiResponse = " Temple opens from 4:00 AM to 8:00 PM daily. Morning Aarti at 6:00 AM, Evening Aarti at 6:00 PM.";
          } else if (q.includes('pooja') || q.includes('price')) {
            aiResponse = " Pooja prices: Regular NPR 500, VIP NPR 2500, Premium NPR 5500. Accommodation: NPR 300-1500 per night.";
          } else if (q.includes('history')) {
            aiResponse = " Sworgadwari Temple was established over 100 years ago by the revered saint Swami Kripasharananda. He is believed to have attained mahasamadhi at this sacred location.";
          } else {
            aiResponse = ` I can help with information about Sworgadwari Temple. You asked: "${userQuestion}". Please ask about location, timings, pooja prices, history, or festivals. Type '/priest' for Pandit mode in Nepali.`;
          }
        }
      }

      const botMessage = { text: aiResponse, isUser: false, time: new Date() };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        text: " Sorry, I'm having trouble connecting to the chatbot service. Please try again later. 🙏",
        isUser: false,
        time: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isTyping) {
      handleSendMessage();
    }
  };

  return (
    <>
      <ChatButton
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
      >
        <Sparkles size={24} />
      </ChatButton>

      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
          >
            <ChatHeader>
              <h3>
                <Bot size={20} />
                Sworgadwari AI
                <span className="ai-badge">🧠 Real AI</span>
                <ModeBadge mode={mode}>
                  {mode === 'priest' ? '🔱 पंडित मोड' : '😊 साधारण मोड'}
                </ModeBadge>
              </h3>
              <button onClick={() => setIsOpen(false)}>
                <Minimize2 size={20} />
              </button>
            </ChatHeader>

            <MessagesArea>
              {messages.map((msg, idx) => (
                <Message key={idx} isUser={msg.isUser}>
                  {!msg.isUser && (
                    <div className="avatar">
                      <Bot size={18} />
                    </div>
                  )}
                  <div className="content">
                    {msg.text}
                    <div style={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '5px' }}>
                      {msg.time.toLocaleTimeString()}
                    </div>
                  </div>
                  {msg.isUser && (
                    <div className="avatar">
                      <User size={18} />
                    </div>
                  )}
                </Message>
              ))}

              {isTyping && (
                <Message isUser={false}>
                  <div className="avatar">
                    <Bot size={18} />
                  </div>
                  <TypingIndicator>
                    <span></span>
                    <span></span>
                    <span></span>
                  </TypingIndicator>
                </Message>
              )}

              <div ref={messagesEndRef} />
            </MessagesArea>

            <InputArea>
              <input
                type="text"
                placeholder={mode === 'priest' ? "पंडित जीलाई प्रश्न लेख्नुहोस्... 🔱" : "Ask anything about Sworgadwari Temple... (Type /priest for Pandit mode)"}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isTyping}
              />
              <button onClick={handleSendMessage} disabled={isTyping || !inputText.trim()}>
                <Send size={18} />
              </button>
            </InputArea>
          </ChatWindow>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatBot;