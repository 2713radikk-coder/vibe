import express from 'express';
import cors from 'cors';
import vibesRouter from './routes/vibes';
import placesRouter from './routes/places';
import eventsRouter from './routes/events';
import authRouter from './routes/auth';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/vibes', vibesRouter);
app.use('/api/places', placesRouter);
app.use('/api/events', eventsRouter);
app.use('/api/auth', authRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 VibeKarta API running on http://localhost:${PORT}`);
});
