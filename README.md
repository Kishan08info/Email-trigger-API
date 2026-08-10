# Email Trigger API

A minimal Express API with one endpoint you trigger manually (via curl, Postman,
or any HTTP client) to send an email through your own Gmail account.

## Setup

### 1. Get a Gmail App Password (one-time, ~2 minutes)

Regular Gmail passwords don't work for apps like this — you need a special
"App Password":

1. Go to https://myaccount.google.com/security and turn on **2-Step Verification**
   if it isn't already on (required for App Passwords to be available).
2. Go to https://myaccount.google.com/apppasswords
3. Under "App name", type anything (e.g. "trigger-api") and click **Create**.
4. Google shows you a 16-character password like `abcd efgh ijkl mnop`.
   Copy it (remove the spaces) — you won't be able to see it again.

### 2. Configure the project

```bash
npm install
cp .env.example .env
```

Open `.env` and fill in:
```
GMAIL_USER=youraddress@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop
```

### 3. Run it

```bash
npm start
```

Server runs at `http://localhost:3000`.

## Usage

```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{"to": "friend@example.com", "subject": "Hello", "message": "Hi from my API!"}'
```

PowerShell alternative (if the curl alias gives you trouble):
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/send-email" -Method Post -ContentType "application/json" -Body '{"to": "friend@example.com", "subject": "Hello", "message": "Hi from my API!"}'
```

### Success response
```json
{ "success": true, "messageId": "<...@gmail.com>" }
```

### Error response
```json
{ "success": false, "error": "..." }
```

## Notes

- This sends **from your own Gmail address**, so recipients will see it come
  from you personally — good for personal projects and testing, not for
  large-scale or business email (Gmail may flag/limit high volume).
- Free Gmail accounts cap outgoing mail around 500/day — plenty for manual
  triggering.
- Never commit your `.env` file or share your App Password. You can revoke
  it anytime at https://myaccount.google.com/apppasswords

## Growing beyond Gmail

If you outgrow personal Gmail sending, swap in a proper transactional email
API — Resend (free tier ~3,000 emails/month) is the easiest modern option.
Only the `transporter`/`sendMail` logic in `index.js` needs to change; the
`/send-email` endpoint and request shape stay the same.
