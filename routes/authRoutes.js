const express = require('express');
const router = express.Router();

const users = new Map(); // In-memory store (replace with DB in real apps)

// Set password (simulate)
router.post('/set-password', (req, res) => {
  const { contact, password } = req.body;

  if (!contact || !password) {
    return res.status(400).json({ error: 'Contact and password required' });
  }

  // Save to DB or in-memory store
  users.set(contact, { password });
  console.log(`🔐 Password set for ${contact}`);
  res.json({ message: 'Password set successfully' });
});

module.exports = router;
