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

## 📂 Project Structure
