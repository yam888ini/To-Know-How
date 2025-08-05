const express = require('express');
const router = express.Router();

const otpMap = new Map(); // Temporary storage

// Send OTP
router.post('/send-otp', (req, res) => {
  const { contact } = req.body;
  if (!contact) return res.status(400).json({ error: 'Contact required' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpMap.set(contact, otp);

  console.log(`📩 OTP for ${contact}: ${otp}`);
  res.json({ message: 'OTP sent successfully (simulated)' });
});

// Verify OTP
router.post('/verify-otp', (req, res) => {
  const { contact, otp } = req.body;
  if (otpMap.get(contact) === otp) {
    otpMap.delete(contact);
    res.json({ verified: true });
  } else {
    res.json({ verified: false });
  }
});

module.exports = router;
