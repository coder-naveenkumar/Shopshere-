const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 1. IMPROVED CORS SETTINGS
app.use(cors({
    origin: 'http://localhost:3000', // Tells the server to allow your React app
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));

// Database Connection
const MONGO_URI = "mongodb://127.0.0.1:27017/ShopSphere";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected!"))
  .catch((err) => console.log("❌ Connection Error:", err));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));