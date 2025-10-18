require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

const users = [
  {
    email: "admin@admin.com",
    fullname: "Admin",
    password: "admin",
    role: "admin"
  },
  {
    fullname: "admin",
    email: "sohail@admin.com",
    password: "admin",
    role: "user"
  },
  {
    fullname: "Sohail kustagi",
    email: "sohailkustagi1@gmail.com",
    password: "12345",
    role: "user"
  },
  {
    fullname: "hfx",
    email: "stackswift7@gmail.com",
    password: "haiza",
    role: "user"
  },
  {
    fullname: "hfz",
    email: "hafizajakkli7@gmail.com",
    password: "hafiza",
    role: "user"
  }
];

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing users (optional - remove this line if you want to keep existing users)
    await User.deleteMany({});
    console.log('🗑️  Cleared existing users');

    // Create users with hashed passwords
    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      await User.create({
        fullname: userData.fullname,
        email: userData.email,
        password: hashedPassword,
        role: userData.role
      });
      console.log(`✅ Created user: ${userData.email} (password: ${userData.password})`);
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nYou can now login with:');
    users.forEach(u => {
      console.log(`  Email: ${u.email} | Password: ${u.password} | Role: ${u.role}`);
    });

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedUsers();
