import mongoose from 'mongoose';

let isDbConnected = false;

/**
 * Connects to MongoDB if MONGO_URI is configured.
 * Gracefully degrades when MONGO_URI is omitted so read-only portfolio endpoints
 * continue serving backend-editable JSON data without crashing.
 */
export async function connectDB() {
  const mongoUri = process.env.MONGO_URI?.trim();

  if (!mongoUri) {
    isDbConnected = false;
    console.info('[DB] MONGO_URI not set. Running without MongoDB (contact persistence disabled).');
    return false;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isDbConnected = true;
    console.info(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return true;
  } catch (error) {
    isDbConnected = false;
    console.error(`[DB] MongoDB connection failed: ${error.message}`);
    return false;
  }
}

export function getDbStatus() {
  return isDbConnected && mongoose.connection.readyState === 1;
}
