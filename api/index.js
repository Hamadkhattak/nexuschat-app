require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('../backend/routes/auth');
const chatRoutes = require('../backend/routes/chat');

const app = express();

app.use(cors());
app.use(express.json());

if (process.env.MONGODB_URI && mongoose.connection.readyState === 0) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('[DB] Connected to MongoDB'))
    .catch((err) => console.error('[DB] Connection failed:', err.message));
}

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: process.env.MONGODB_URI ? 'mongodb' : 'demo',
  });
});

module.exports = app;
