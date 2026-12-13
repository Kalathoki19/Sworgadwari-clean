# Sworgadwari Temple Project

A web application for Sworgadwari Temple — featuring a booking system, Nepali chatbot, and hotel/prasad booking facilities.

## 📌 Features

- **Booking System**: Temple visit, hotel, and prasad booking
- **Nepali Chatbot**: Temple assistance through the Node.js chatbot API and OpenRouter
- **REST API**: Node.js/Express backend
- **Frontend**: User-friendly interface

## 🛠️ Tech Stack

| Part | Technology |
|------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Chatbot | Node.js, OpenRouter |
| Frontend | (Write your framework — React/Vue/HTML) |
| Authentication | JWT, bcryptjs |

## Chatbot setup

The chatbot API is started with `node backend/chatbot-api.js` and listens on
port `5002` locally (or the `PORT` provided by the hosting service). Set
`OPENROUTER_API_KEY` in `backend/.env` for local development and in the chatbot
service environment on Render. The frontend uses the
local chatbot URL during development and the deployed Render URL in production;
set `REACT_APP_CHATBOT_API_URL` at build time to override either URL.

## Frontend API URL

The frontend uses `http://localhost:5003` for the Node.js API by default. To
use a deployed backend, set `REACT_APP_API_URL` to its base URL (without `/api`)
in the frontend environment before starting or building the frontend.

## Khalti payments

Both Digital Prasad and Divine Visit checkout use Khalti ePayment v2. Create a
Khalti merchant account and add its **secret** key to `backend/.env`; never put
the secret key in frontend code or commit it:

```env
KHALTI_SECRET_KEY=test_secret_key_from_khalti
FRONTEND_URL=http://localhost:3000
```

Use the test secret key while developing, and replace it with the live secret
key for production. In development the backend detects localhost's frontend
port, including when CRA selects port 3001. In production, set `FRONTEND_URL`
to the exact public frontend origin. The backend calculates the booking price
itself, starts checkout with Khalti, and confirms the booking only after the
backend verifies Khalti's payment lookup response. `KHALTI_API_BASE_URL` can
optionally override Khalti's default ePayment v2 API base URL.

## 📂 Project Structure
