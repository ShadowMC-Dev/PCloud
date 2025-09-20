const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Mock login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if(username === 'admin' && password === 'password'){
    return res.json({ success: true, token: 'mock-jwt-token' });
  }
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});

// Mock server creation endpoint
app.post('/api/servers', (req, res) => {
  return res.json({ success: true, serverId: 'srv-' + Date.now() });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
