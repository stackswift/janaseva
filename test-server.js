require('dotenv').config();

console.log('Loading express...');
const express = require('express');

console.log('Loading mongoose...');
const mongoose = require('mongoose');

console.log('Loading passport config...');
const passport = require('./config/passport');

console.log('Loading User model directly...');
const User = require('./models/User');

console.log('All modules loaded successfully!');

const app = express();
console.log('Express app created');

console.log('Attempting to connect to MongoDB...');
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
    console.log('Test server setup complete - all modules loaded successfully!');
    process.exit(0); // Exit successfully
  }).catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

console.log('MongoDB connection initiated...');
