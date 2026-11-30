import mongoose from 'mongoose';

let connectionPromise = null;

export async function connectDB() {
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        dbName: 'private-place-events-db'
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;

  return mongoose.connection;
}