require('dotenv').config()
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());

// --- ADD THIS LINE FOR DEBUGGING ---
app.use((req, res, next) => {
    console.log(`[Backend Request] ${req.method} ${req.url}`);
    next();
});
// --- END DEBUGGING LINE ---

// ✅ MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/online_kitchen', {
    // ...
}) 
// ...
// ✅ Import Routes (make sure each file exports a Router function)
const orderRoutes = require('./routes/orders');
const userRoutes = require('./routes/users');
const instructionRoutes = require('./routes/instructions');

// ✅ Use Routes
app.use('/api/orders', orderRoutes);         // Example: POST /api/orders
app.use('/api/users', userRoutes);           // Example: POST /api/users/register
app.use('/api/instructions', instructionRoutes); // Example: POST /api/instructions

// ✅ Root route
app.get('/', (req, res) => {
  res.send('✅ Online Kitchen API is running');
});

// ✅ Optional test route
app.get('/test', (req, res) => {
  res.send('✅ Backend test route working');
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});