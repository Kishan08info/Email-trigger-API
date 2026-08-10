// Manual-trigger Email API
// POST /send-email  { "to": "someone@example.com", "subject": "Hi", "message": "Hello!" }
// Sends the email via your own Gmail account using Nodemailer + an App Password.
// Free, no third-party signup, works right away.

const express = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(express.json());

// Gmail credentials come from your .env file (never hard-code them here).
const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;

// Reusable transporter (the thing that actually talks to Gmail's SMTP server).
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_APP_PASSWORD
  },
  tls: {
    rejectUnauthorized: false
  }
});
app.post('/send-email', async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !message) {
    return res.status(400).json({
      success: false,
      error: 'Both "to" and "message" are required in the JSON body. "subject" is optional.'
    });
  }

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return res.status(500).json({
      success: false,
      error: 'Server is missing GMAIL_USER or GMAIL_APP_PASSWORD in .env — see README for setup.'
    });
  }

  try {
    const info = await transporter.sendMail({
      from: GMAIL_USER,
      to,
      subject: subject || '(no subject)',
      text: message
    });

    return res.status(200).json({
      success: true,
      messageId: info.messageId
    });
  } catch (err) {
    console.error('Error sending email:', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Simple health check
app.get('/', (req, res) => {
  res.send('Email trigger API is running. POST to /send-email with { to, subject, message }.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Email trigger API listening on http://localhost:${PORT}`);
});
