const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const prasadRoutes = require('./routes/prasad');
const hotelRoutes = require('./routes/hotel'); 
const paymentRoutes = require('./routes/payments');

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sworgadwari', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' MongoDB Connected Successfully'))
.catch(err => console.error(' MongoDB Connection Error:', err));

// Routes
const bookingRoutes = require('./routes/api');
app.use('/api', bookingRoutes);
app.use('/api', prasadRoutes);
app.use('/api', hotelRoutes);  
app.use('/api', paymentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Sworgadwari Temple API is running' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const server = app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(` http://localhost:${PORT}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the other backend process or set a different PORT.`);
    process.exit(1);
  }

  throw error;
});