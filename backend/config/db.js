const mongoose = require("mongoose");

/**
 * Connects to MongoDB Atlas using the MONGO_URI from the .env file.
 * If the connection fails the server stops, so you notice the problem immediately.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is missing. Create backend/.env (see .env.example).");
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
