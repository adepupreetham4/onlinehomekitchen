const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const userRoutes = require('./routes/users'); // or 'userRoutes' if you named it that
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ MongoDB connected');
}).catch((error) => {
  console.error('❌ MongoDB connection failed:', error.message);
});

// API routes
app.use('/api/users', userRoutes);   // e.g., /api/users/register
app.use('/api/orders', orderRoutes); // e.g., /api/orders

// Root route
app.get('/', (req, res) => {
  res.send('🍽️ Welcome to Online Kitchen API!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
