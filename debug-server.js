require('dotenv').config();

console.log('Loading express...');
const express = require('express');

console.log('Loading express-session...');
const session = require('express-session');

console.log('Loading mongoose...');
const mongoose = require('mongoose');

console.log('Loading path...');
const path = require('path');

console.log('Loading passport config...');
const passport = require('./config/passport');

console.log('All modules loaded successfully!');

const app = express();
console.log('Express app created');

const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

console.log('Environment check passed');

// Security middleware for production
if (isProduction) {
  app.set('trust proxy', 1);
}

console.log('Attempting to connect to MongoDB...');
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
  }).catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

console.log('Test server setup complete - mimicking original server.js structure');
