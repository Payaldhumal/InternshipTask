const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

async function seedAdmin() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/internship_task';
  const email = process.env.ADMIN_EMAIL;
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before running seed:admin');
    process.exit(1);
  }

  await mongoose.connect(mongoUri);

  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    if (existing.username !== username) existing.username = username;
    await existing.save();
    console.log('Existing user promoted/updated as admin');
  } else {
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashed, role: 'admin' });
    console.log('Admin user created');
  }

  await mongoose.disconnect();
}

seedAdmin().catch(async (err) => {
  console.error('Failed to seed admin:', err.message);
  try {
    await mongoose.disconnect();
  } catch (_) {
    // no-op
  }
  process.exit(1);
});
