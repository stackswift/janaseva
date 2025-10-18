// Script to delete all users except admin
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://sohailkustagi:wZlZzVXRoHNBzWTr@cluster0.dsftkum.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

async function deleteNonAdminUsers() {
  await mongoose.connect(MONGO_URI);
  const result = await User.deleteMany({ role: { $ne: 'admin' } });
  console.log(`Deleted ${result.deletedCount} users (non-admin).`);
  await mongoose.disconnect();
}

deleteNonAdminUsers().catch(err => {
  console.error(err);
  process.exit(1);
});
