import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env first, then fall back to root .env if needed
dotenv.config({ path: path.resolve(__dirname, '.env') });
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.resolve(__dirname, '..', '.env') });
}

const app = express();
const PORT = process.env.PORT || 5000;

const LOCAL_DEVELOPMENT_ORIGIN = 'http://localhost:5173';
const PRODUCTION_ORIGIN = 'https://mini-inventory-manager-five.vercel.app';
const MAIN_PREVIEW_ORIGIN =
  'https://mini-inventory-manager-git-main-karthika007kar-2375s-projects.vercel.app';
const PROJECT_PREVIEW_ORIGIN =
  /^https:\/\/mini-inventory-manager-[a-z0-9-]+-karthika007kar-2375s-projects\.vercel\.app$/;

const allowedOrigins = new Set([
  LOCAL_DEVELOPMENT_ORIGIN,
  PRODUCTION_ORIGIN,
  MAIN_PREVIEW_ORIGIN,
  ...(process.env.CLIENT_URL ? [process.env.CLIENT_URL] : []),
]);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.has(origin) ||
        PROJECT_PREVIEW_ORIGIN.test(origin)
      ) {
        return callback(null, true);
      }

      return callback(null, false);
    },
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Mini Inventory Manager API is running',
  });
});

app.use('/api/products', productRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON request body' });
  }

  if (err.name === 'ValidationError') {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors || {})) {
      errors[field] = detail.message;
    }
    const firstMessage = Object.values(errors)[0] || 'Validation failed';
    return res.status(400).json({ message: firstMessage, errors });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid input format' });
  }

  console.error('Server error:', err.message);
  return res.status(err.status || 500).json({
    message: err.status && err.status < 500 ? err.message : 'Internal server error',
  });
});

export async function startServer() {
  try {
    await connectDB();
    return app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Startup failed: ${error.message}`);
    process.exit(1);
  }
}

const isMainModule =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMainModule) {
  startServer();
}

export default app;
