const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/voting_app';
  try {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');
    await seedAdmin();
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('🔄 Retrying in 5 seconds...');
    setTimeout(connectDB, 5000);
  }
}

async function seedAdmin() {
  const User = require('../models/User');
  const existing = await User.findOne({ role: 'admin' });
  if (!existing) {
    const hash = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      password: hash,
      phone: '+0000000000',
      role: 'admin'
    });
    console.log('🔑 Default admin created → admin / admin123');
  }
}

module.exports = connectDB;
