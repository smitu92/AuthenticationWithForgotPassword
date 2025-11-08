// src/config/database.js
import mongoose from 'mongoose';
import { config } from './environment.js';
import { logger } from '../utils/logger.js';

export async function connectDB() {
  try {
    await mongoose.connect(config.mongodb.uri, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true,
    });
    logger.info('Connected to MongoDB successfully');
  } catch (error) {
    logger.error('MongoDB connection error:', error);
    throw error;
  }
}

export function disconnectDB() {
  return mongoose.disconnect();
}
