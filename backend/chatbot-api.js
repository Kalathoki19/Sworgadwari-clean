const express = require('express');
const cors = require('cors');

require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'mistralai/mistral-7b-instruct:free';
let currentMode = 'normal';

// CORS: Vercel frontend र localhost दुवैलाई अनुमति
app.use(cors({
  origin: ['https://sworgadwari-clean.vercel.app', 'http://localhost:3000']
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Sworgadwari API is running!' });
});

app.post('/chat', async (req, res) => {
  const question = req.body?.message;

  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({
      reply: 'कृपया आफ्नो प्रश्न लेख्नुहोस्।',
      error: 'The message field must be a non-empty string.',
    });
  }

  const normalizedQuestion = question.trim();

  if (normalizedQuestion.toLowerCase() === '/priest') {
    currentMode = 'priest';
    return res.json({
      reply: "🙏 **Priest Mode Active** 🙏\n\nअब म पंडित भाषामा जवाफ दिनेछु। 'श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद'। ॐ नमः शिवाय।\n\n**Normal mode** फर्कन '/normal' टाइप गर्नुहोस्। 🕉️",
    });
  }

  if (normalizedQuestion.toLowerCase() === '/normal') {
    currentMode = 'normal';
    return res.json({
      reply: "😊 **Normal Mode Active**\n\nI'll now respond as a regular friendly assistant. Type '/priest' to switch back to Pandit mode. 🙏",
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      reply: 'च्याटबोट सेवा अहिले उपलब्ध छैन।',
      error: 'OPENROUTER_API_KEY is not configured on the chatbot service.',
    });
  }

  const systemPrompt = currentMode === 'priest'
    ? `You are a Temple Priest (Pandit) at Sworgadwari Temple, Pyuthan, Nepal.
Answer in Nepali, respectfully and warmly. Begin with "🙏 श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद" and end with "जय स्वर्गद्वारी महाप्रभु 🕉️". Include an appropriate mantra such as "ॐ नमः शिवाय" when relevant.`
    : 'You are a friendly AI assistant for Sworgadwari Temple. Answer naturally, warmly, and concisely.';

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: normalizedQuestion },
        ],
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(30000),
    });

    let result;
    try {
      result = await response.json();
    } catch (error) {
      console.error('OpenRouter returned invalid JSON:', error.message);
      return res.status(502).json({
        reply: 'च्याटबोटबाट मान्य जवाफ प्राप्त भएन।',
        error: 'OpenRouter returned an invalid response.',
      });
    }

    if (!response.ok) {
      const upstreamError = result?.error?.message || `HTTP ${response.status}`;
      console.error('OpenRouter request failed:', upstreamError);
      return res.status(502).json({
        reply: 'च्याटबोटमा त्रुटि भयो।',
        error: `OpenRouter request failed: ${upstreamError}`,
      });
    }

    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) {
      console.error('OpenRouter response did not contain a chat completion.');
      return res.status(502).json({
        reply: 'च्याटबोटबाट जवाफ प्राप्त भएन।',
        error: 'OpenRouter response did not contain a chat completion.',
      });
    }

    res.json({ reply: answer.trim() });
  } catch (error) {
    console.error('OpenRouter request error:', error.message);
    const isTimeout = error.name === 'TimeoutError';
    res.status(isTimeout ? 504 : 502).json({
      reply: 'च्याटबोटमा त्रुटि भयो।',
      error: isTimeout
        ? 'The chatbot request timed out.'
        : 'Could not connect to OpenRouter.',
    });
  }
});

if (require.main === module) {
  const PORT = process.env.PORT || 5002;
  app.listen(PORT, '0.0.0.0', () => console.log(`Server on ${PORT}`));
}

module.exports = app;