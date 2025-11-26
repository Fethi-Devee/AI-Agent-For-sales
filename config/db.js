// src/config/db.js
/**
 * Database Connection: MongoDB via Mongoose
 * Handles automatic reconnection + clean error messages
 */

import mongoose from 'mongoose';
import logger from './logger.js';

const MONGO_URI = process.env.MONGO_URI;

export default async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI, {
            autoIndex: true,
            connectTimeoutMS: 5000,
        });

        logger.info('🟢 Connected to MongoDB');
    } catch (error) {
        logger.error('🔴 MongoDB Connection Error:', error.message);
        process.exit(1);
    }
}
