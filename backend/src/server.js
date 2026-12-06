import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

//a
import authRoutes from './routes/auth.js';
import kosRoutes from './routes/kos.js';
import favoritesRoutes from './routes/favorites.js';
import bookingsRoutes from './routes/bookings.js';
import messagesRoutes from './routes/messages.js';
import notificationsRoutes from './routes/notifications.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (
      !origin ||
      allowedOrigins.includes('*') ||
      allowedOrigins.includes(origin) ||
      /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
    ) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'kosfinder-backend' });
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'kosfinder-backend',
    supabaseConfigured: Boolean(
      process.env.SUPABASE_URL &&
      (process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY)
    ),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/kos', kosRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/notifications', notificationsRoutes);

app.use((err, _req, res, _next) => {
  console.error('[Backend Error]', err);
  res.status(500).json({ error: 'Terjadi kesalahan internal server.' });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`KosFinder backend running on http://localhost:${PORT}`);
  });
}

export default app;
