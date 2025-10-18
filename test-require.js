require('dotenv').config();

console.log('Testing User model require...');
try {
  const User = require('./models/User');
  console.log('✅ User model loaded successfully:', User.modelName);
} catch (error) {
  console.error('❌ Error loading User model:', error.message);
}

console.log('Testing passport config require...');
try {
  const passport = require('./config/passport');
  console.log('✅ Passport config loaded successfully');
} catch (error) {
  console.error('❌ Error loading passport config:', error.message);
}
