const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '10mb' }));           // katta JSON'larga qarshi himoya
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS (agar frontend bilan ishlasangiz kerak bo‘ladi)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');   // yoki aniq domen kiriting
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Health check (monitoring va deploy uchun juda foydali)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Asosiy sahifa
app.get('/', (req, res) => {
  res.send('Salom Toshkent! Server ishlayapti 🚀');
});

// API misoli
app.get('/api/info', (req, res) => {
  const now = new Date();
  res.json({
    city: 'Tashkent',
    timezone: 'Asia/Tashkent',
    time: now.toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' }),
    iso: now.toISOString(),
    message: 'xAI + Grok = qiziqarli loyihalar 🔥',
    version: '1.0.0'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Yo‘l topilmadi: ${req.method} ${req.originalUrl}`,
    status: 404
  });
});

// Global xato ishlov beruvchi (oxirida bo‘lishi kerak)
app.use((err, req, res, next) => {
  console.error('Server xatosi:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' 
      ? 'Xatolik yuz berdi' 
      : err.message
  });
});

app.listen(port, () => {
  console.log(`Server ishga tushdi → http://localhost:${port}`);
  console.log(`Health check: http://localhost:${port}/health`);
});
