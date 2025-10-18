require('dotenv').config();

console.log('Step 1: Loading express...');
const express = require('express');

console.log('Step 2: Loading express-session...');
const session = require('express-session');

console.log('Step 3: Loading mongoose...');
const mongoose = require('mongoose');

console.log('Step 4: Loading path...');
const path = require('path');

console.log('Step 5: Loading passport config...');
const passport = require('./config/passport');

console.log('Step 6: Creating express app...');
const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

console.log('Step 7: Loading route modules...');
try {
  const authRoutes = require('./routes/auth');
  console.log('✅ Auth routes loaded');
} catch (error) {
  console.error('❌ Error loading auth routes:', error.message);
}

try {
  const dashboardRoutes = require('./routes/dashboard');
  console.log('✅ Dashboard routes loaded');
} catch (error) {
  console.error('❌ Error loading dashboard routes:', error.message);
}

try {
  const requestRoutes = require('./routes/requests');
  console.log('✅ Request routes loaded');
} catch (error) {
  console.error('❌ Error loading request routes:', error.message);
}

console.log('Step 8: All modules loaded successfully!');
console.log('If you see this message, the issue is not with module loading.');

process.exit(0);
