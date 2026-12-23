// server.js (optional local static server — not needed for Vercel static P2P deploy)
const express = require('express');
const http = require('http');
const path = require('path');

const app = express();
const server = http.createServer(app);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, mode: 'p2p-webrtc' });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Static server running on http://localhost:${PORT}`);
});