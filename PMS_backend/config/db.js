const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined. Set it in your environment variables.');
  }

  const connection = await mongoose.connect(mongoUri);
  return connection;
};

module.exports = connectDB;
