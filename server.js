// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-otp", (req, res) => {
  const { contact } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  console.log(`📩 OTP for ${contact}: ${otp}`);
  res.json({ message: "OTP sent successfully!" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
