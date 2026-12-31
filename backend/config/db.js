const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gym_anu';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (err) {
    console.warn(`MongoDB connection failed (${err.message}).`);
    console.warn('API will stay online and return 503 for DB routes until MongoDB is reachable.');
    return false;
  }
}

module.exports = connectDB;
