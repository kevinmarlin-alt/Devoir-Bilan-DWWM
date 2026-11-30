import mongoose from 'mongoose';
import { connectDB } from '../db/mongodb.js';
import { AppError } from '../errors/AppError.js';

export async function ensureDatabase(req, res, next) {
  try {
    await connectDB();

    if (mongoose.connection.readyState !== 1) {
        throw new AppError('MongoDB indisponible', {
            status: 503,
            code: 'EVENTS_SERVER_UNAVAILABLE'
        });
    }

    next();
  } catch (error) {
    console.error(error);

  }
}