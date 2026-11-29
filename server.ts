import express from 'express';
import cors from 'cors';

const app = express();
const PORT = Number(process.env.PORT || 3000);
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '*')
  .split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => res.json({ name: 'NAQSH API', status: 'running' }));
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', atelier: 'NAQSH', timestamp: new Date().toISOString() });
});

app.post('/api/gazette/subscribe', (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }
  // This endpoint validates the request. Persist subscribers in a trusted database
  // before treating this as a production mailing-list service.
  return res.status(200).json({ success: true, message: 'You have been registered for private drop invitations.' });
});

app.post('/api/checkout/validate', (req, res) => {
  const { items, promoCode, giftPackaging } = req.body ?? {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, error: 'Your shopping bag is empty.' });
  }
  if (items.length > 100) return res.status(400).json({ success: false, error: 'Too many items in one request.' });

  let subtotal = 0;
  for (const item of items) {
    const price = Number(item?.price);
    const quantity = Number(item?.quantity ?? 1);
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      return res.status(400).json({ success: false, error: 'One or more cart items are invalid.' });
    }
    subtotal += price * quantity;
  }
  const code = typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : '';
  const discount = ['ATELIER10', 'HERITAGE'].includes(code) ? Math.round(subtotal * 0.1) : 0;
  const giftThreshold = 35000;
  return res.json({
    success: true,
    subtotal,
    discount,
    taxesIncluded: true,
    taxPercentage: 12,
    freeExpressCourier: true,
    eligibleForArchivalStole: subtotal >= giftThreshold,
    awayFromGift: Math.max(0, giftThreshold - subtotal),
    giftPackaging: Boolean(giftPackaging),
    total: subtotal - discount,
  });
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('API error:', err);
  res.status(500).json({ success: false, error: 'An unexpected server error occurred.' });
});

app.listen(PORT, '0.0.0.0', () => console.log(`NAQSH API listening on port ${PORT}`));
