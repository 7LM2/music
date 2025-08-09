# Mega Music Bot

Full-featured Discord music bot with per-guild settings (SQLite), DJ role, slash and prefix commands.

## Quickstart
1. Copy repository.
2. Create `.env` from `.env.example`.
3. `npm ci`
4. `npm run register` (if you set GUILD_ID).
5. `npm start`

## Notes
- Uses better-sqlite3 for small, fast local DB storage in `./data/settings.sqlite`.
- Commands that change playback (skip/volume/shuffle) require the DJ role if configured, or Manage Server permission.
- For 24/7 hosting use a VPS and `pm2`.
