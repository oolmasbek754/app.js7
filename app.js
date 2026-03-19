const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Oddiy route
app.get('/', (req, res) => {
  res.send('Salom Tashkent! Server ishlayapti 🚀');
});

// API misoli
app.get('/api/info', (req, res) => {
  res.json({
    city: 'Tashkent',
    time: new Date().toLocaleString('uz-UZ'),
    message: 'xAI + Grok = qiziqarli loyihalar'
  });
});


app.listen(port, () => {
  console.log(`Server http://localhost:${port} da ishga tushdi`);
});
