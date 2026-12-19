# Discord OAuth2 setup (Vercel)

This adds website-only Discord sign-in and lists servers where the signed-in user is the owner or has Manage Server / Administrator permission. It does not change or connect to the running bot process or its database.

## Vercel environment variables

In Vercel → Project → Settings → Environment Variables, add these for Production (and Preview if testing previews):

- `DISCORD_CLIENT_ID`: Alucard Discord application's Application ID.
- `DISCORD_CLIENT_SECRET`: OAuth2 Client Secret from Discord Developer Portal → OAuth2.
- `DISCORD_REDIRECT_URI`: exactly `https://alucard-dashboard.vercel.app/api/auth/callback` (change the domain if your production domain differs).
- `SESSION_SECRET`: a unique random secret of at least 32 characters. Generate locally in PowerShell with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. Do not commit or share it.

## Discord Developer Portal

In Alucard application → OAuth2 → Redirects, add exactly:
`https://alucard-dashboard.vercel.app/api/auth/callback`

Use the Application ID and Client Secret only in Vercel environment variables. Never put the Client Secret or bot token in frontend files.

## Deploy

After setting variables, redeploy the latest Vercel deployment. Open the website → My servers → Connect Discord. The OAuth flow requests only `identify` and `guilds`. Session tokens are encrypted in an HttpOnly, SameSite cookie; the refresh token is also stored encrypted. API responses are marked no-store.

## Scope

This implementation provides login, logout, current-user status and eligible server listing. It does not yet change bot settings; that requires a separate settings API and a defined integration with the bot's existing configuration storage. The bot is untouched.
