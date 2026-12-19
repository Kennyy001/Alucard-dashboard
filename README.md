# Alucard Dashboard

A Vercel-ready, static dashboard frontend for the Alucard Discord bot.

## Deploy
1. Extract this folder and push its contents to a GitHub repository.
2. Import the repository into Vercel.
3. Framework Preset: **Other**. Build Command: leave empty. Output Directory: `public`.
4. Deploy.

## Configure
Edit `public/config.js`:
- `inviteUrl`: your bot invite URL.
- `supportUrl`: your support server invite.
- `statusApiUrl`: optional public HTTPS endpoint that returns JSON:
  `{ "online": true, "servers": 123, "users": 456, "uptime": "3d 4h", "ping": 42 }`
- `dashboardApiUrl`: optional API base URL for future authenticated guild settings.

This is a frontend dashboard. It does not connect directly to your bot's SQLite database or expose Razorpay/Discord secrets. Do not put bot tokens, Razorpay keys, webhook secrets, or database files in this repository.

## Current scope
- Responsive public landing/dashboard UI
- Command directory with category filters and search
- Feature overview and Premium plan information
- Status panel with optional external status API
- Server setup and documentation pages
- Placeholder sign-in/connect UI; OAuth2 and live server controls require a separately hosted backend/API

## Important integration note
Vercel serverless functions are not a suitable place to run your persistent Discord bot process or store a local SQLite database. Keep the bot and its database on your existing host. Add a secure backend API on a persistent host for OAuth2, guild configuration, premium entitlement checks, and admin actions before enabling live controls.
