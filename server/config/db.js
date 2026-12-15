import dns from 'node:dns';
import mongoose from 'mongoose';

const LOOPBACK_DNS_SERVERS = new Set(['127.0.0.1', '::1']);

/**
 * Connect to MongoDB using the MONGODB_URI environment variable.
 * Fails fast with a clear, credential-safe error if configuration or connectivity fails.
 */
export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error(
      'MONGODB_URI is missing. Create server/.env (based on .env.example) and set MONGODB_URI to your MongoDB Atlas connection string.'
    );
  }

  // On Windows, Node's c-ares resolver can fall back to loopback DNS (127.0.0.1 / ::1),
  // causing mongodb+srv:// SRV lookups to fail with ECONNREFUSED.
  if (mongoUri.startsWith('mongodb+srv://')) {
    const currentServers = dns.getServers();
    if (
      currentServers.length > 0 &&
      currentServers.every((server) => LOOPBACK_DNS_SERVERS.has(server))
    ) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected (${mongoose.connection.name})`);
  } catch (error) {
    throw new Error(`MongoDB connection failed: ${error.message}`);
  }

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB runtime error:', err.message);
  });
}
