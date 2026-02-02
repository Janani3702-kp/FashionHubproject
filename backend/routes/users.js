const express = require('express');
const router = express.Router();

// Mock login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ success: true, role: 'admin' });
  } else if (username === 'user' && password === 'user123') {
    res.json({ success: true, role: 'user' });
  } else {
    res.json({ success: false });
  }
});

module.exports = router;
