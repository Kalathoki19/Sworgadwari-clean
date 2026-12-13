const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = express();
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'mistralai/mistral-7b-instruct:free';
let currentMode = 'normal';

// Khalti base URL — environment अनुसार
const KHALTI_BASE_URL =
  process.env.KHALTI_ENV === 'prod'
    ? 'https://khalti.com/api/v2'
    : 'https://dev.khalti.com/api/v2';

// CORS: Vercel frontend र localhost दुवैलाई अनुमति
app.use(cors({
  origin: ['https://sworgadwari-clean.vercel.app', 'http://localhost:3000']
}));
app.use(express.json());

// ============================================
// MongoDB जडान (cache सहित)
// ============================================
let db = null;
async function connectDB() {
  if (db) return db;
  const client = new MongoClient(process.env.MONGODB_URI, {
    autoSelectFamily: false,
    serverSelectionTimeoutMS: 5000,
  });
  await client.connect();
  db = client.db('sworgadwari');
  return db;
}

// ============================================
// Root route
// ============================================
app.get('/', (req, res) => {
  res.json({ message: 'Sworgadwari API is running!' });
});

// ============================================
// च्याटबोट
// ============================================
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

// ============================================
// प्रसाद बुकिङ सिर्जना
// ============================================
app.post('/api/prasad-booking', async (req, res) => {
  try {
    const { userEmail, userName, userPhone, items, totalAmount } = req.body;

    if (!userEmail || !userName || !userPhone || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }

    const database = await connectDB();
    const computedTotal = totalAmount || items.reduce((s, i) => s + i.price, 0);

    const result = await database.collection('prasadbookings').insertOne({
      userEmail,
      userName,
      userPhone,
      items,
      totalAmount: computedTotal,
      status: 'pending',
      createdAt: new Date(),
    });

    res.json({
      success: true,
      data: { _id: result.insertedId.toString() },
      message: 'Prasad booking created.',
    });
  } catch (err) {
    console.error('Prasad booking error:', err.message);
    res.status(500).json({ success: false, message: 'Could not create booking.' });
  }
});

// ============================================
// भ्रमण बुकिङ सिर्जना (Visit Booking)
// ============================================
app.post('/api/bookings', async (req, res) => {
  try {
    const { name, email, phone, date, time, numberOfPeople, poojaType, accommodation, specialRequests, countryCode } = req.body;

    if (!name || !email || !phone || !date || !time || !numberOfPeople) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }

    // रकम गणना
    let totalAmount = 0;
    if (poojaType === 'regular') totalAmount = 500;
    else if (poojaType === 'vip') totalAmount = 2500;
    else if (poojaType === 'premium') totalAmount = 5500;
    else if (poojaType === 'elite') totalAmount = 11000;
    if (numberOfPeople > 1) totalAmount += (numberOfPeople - 1) * 300;
    if (accommodation === 'yes') totalAmount += 1500;

    const database = await connectDB();
    const result = await database.collection('visitbookings').insertOne({
      name, email, phone, date, time, numberOfPeople, poojaType, accommodation, specialRequests, countryCode,
      totalAmount,
      status: 'pending',
      createdAt: new Date(),
    });

    res.json({
      success: true,
      data: { _id: result.insertedId.toString(), totalAmount },
      message: 'Visit booking created.',
    });
  } catch (err) {
    console.error('Visit booking error:', err.message);
    res.status(500).json({ success: false, message: 'Could not create booking.' });
  }
});

// ============================================
// Khalti भुक्तानी — initiate (सामान्य, prasad र visit दुवैको लागि)
// ============================================
app.post('/api/khalti/initiate', async (req, res) => {
  const secretKey = process.env.KHALTI_SECRET_KEY;
  if (!secretKey) {
    return res.status(503).json({
      error: 'KHALTI_SECRET_KEY is not configured on the backend.',
    });
  }

  const { amount, purchase_order_id, purchase_order_name, return_url, website_url } = req.body;

  if (!amount || Number(amount) < 1000) {
    return res.status(400).json({
      error: 'Amount must be at least 1000 paisa (Rs. 10).',
    });
  }

  try {
    const response = await fetch(`${KHALTI_BASE_URL}/epayment/initiate/`, {
      method: 'POST',
      headers: {
        Authorization: `Key ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Number(amount),
        purchase_order_id,
        purchase_order_name,
        return_url: return_url || `${process.env.KHALTI_WEBSITE_URL}/api/khalti/callback`,
        website_url: website_url || process.env.KHALTI_WEBSITE_URL,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('=== KHALTI INITIATE ERROR ===');
      console.error('Status:', response.status);
      console.error('Data:', JSON.stringify(data));
      return res.status(response.status).json({
        error: 'Khalti initiate failed',
        details: data,
      });
    }

    res.json(data);
  } catch (err) {
    console.error('=== KHALTI INITIATE EXCEPTION ===');
    console.error('Message:', err.message);
    console.error('Stack:', err.stack);
    res.status(502).json({ error: 'Could not connect to Khalti.' });
  }
});

// ============================================
// भुक्तानी सुरु गर्ने (visit को लागि, BookingForm बाट)
// ============================================
app.post('/api/payments/initiate', async (req, res) => {
  const secretKey = process.env.KHALTI_SECRET_KEY;
  if (!secretKey) {
    return res.status(503).json({ success: false, message: 'KHALTI_SECRET_KEY is not configured.' });
  }

  const { type, bookingId } = req.body;
  if (!type || !bookingId) {
    return res.status(400).json({ success: false, message: 'Missing type or bookingId.' });
  }

  try {
    const database = await connectDB();
    let booking;
    let collectionName;

    if (type === 'visit') {
      collectionName = 'visitbookings';
      booking = await database.collection(collectionName).findOne({ _id: new ObjectId(bookingId) });
    } else if (type === 'prasad') {
      collectionName = 'prasadbookings';
      booking = await database.collection(collectionName).findOne({ _id: new ObjectId(bookingId) });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid booking type.' });
    }

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    const amountInPaisa = Math.round(booking.totalAmount * 100);

    const response = await fetch(`${KHALTI_BASE_URL}/epayment/initiate/`, {
      method: 'POST',
      headers: {
        Authorization: `Key ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInPaisa,
        purchase_order_id: bookingId,
        purchase_order_name: `${type === 'visit' ? 'Visit' : 'Prasad'} Booking ${bookingId}`,
        return_url: `${process.env.KHALTI_WEBSITE_URL}/api/khalti/callback`,
        website_url: process.env.KHALTI_WEBSITE_URL,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('=== KHALTI INITIATE ERROR ===');
      console.error('Status:', response.status);
      console.error('Data:', JSON.stringify(data));
      return res.status(response.status).json({
        success: false,
        message: 'Khalti initiate failed',
        details: data,
      });
    }

    res.json({
      success: true,
      paymentUrl: data.payment_url,
      pidx: data.pidx,
    });
  } catch (err) {
    console.error('Payment initiate error:', err.message);
    res.status(502).json({ success: false, message: 'Could not connect to Khalti.' });
  }
});

// ============================================
// Khalti भुक्तानी — callback (पुष्टि)
// ============================================
app.get('/api/khalti/callback', async (req, res) => {
  const secretKey = process.env.KHALTI_SECRET_KEY;
  const { pidx } = req.query;

  if (!pidx || !secretKey) {
    return res.redirect(`${process.env.KHALTI_WEBSITE_URL}/payment/failed`);
  }

  try {
    const response = await fetch(`${KHALTI_BASE_URL}/epayment/lookup/`, {
      method: 'POST',
      headers: {
        Authorization: `Key ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ pidx }),
    });

    const data = await response.json();

    if (data.status === 'Completed') {
      const database = await connectDB();

      // visit र prasad दुवैमा अपडेट गर्ने प्रयास
      const orderId = data.purchase_order_id;
      const updateData = {
        $set: { status: 'paid', pidx: data.pidx, transactionId: data.transaction_id, paidAt: new Date() },
      };

      await database.collection('visitbookings').updateOne({ _id: new ObjectId(orderId) }, updateData).catch(() => {});
      await database.collection('prasadbookings').updateOne({ _id: new ObjectId(orderId) }, updateData).catch(() => {});

      res.redirect(`${process.env.KHALTI_WEBSITE_URL}/payment/success`);
    } else {
      res.redirect(`${process.env.KHALTI_WEBSITE_URL}/payment/failed`);
    }
  } catch (err) {
    console.error('Khalti lookup error:', err.message);
    res.redirect(`${process.env.KHALTI_WEBSITE_URL}/payment/failed`);
  }
});

// ============================================
// सर्भर सुरु
// ============================================
if (require.main === module) {
  const PORT = process.env.PORT || 5003;
  app.listen(PORT, '0.0.0.0', () => console.log(`Server on ${PORT}`));
}

module.exports = app;