const Database = require('better-sqlite3');
const fs = require('fs');
if (!fs.existsSync('./data')) fs.mkdirSync('./data');
const db = new Database('./data/settings.sqlite');

db.exec(`
CREATE TABLE IF NOT EXISTS guilds (
  guild_id TEXT PRIMARY KEY,
  prefix TEXT DEFAULT '!',
  volume INTEGER DEFAULT 80,
  dj_role_id TEXT DEFAULT NULL
);
`);

module.exports = {
  getGuild: (guildId) => {
    const row = db.prepare('SELECT * FROM guilds WHERE guild_id = ?').get(guildId);
    if (row) return row;
    db.prepare('INSERT OR REPLACE INTO guilds (guild_id) VALUES (?)').run(guildId);
    return db.prepare('SELECT * FROM guilds WHERE guild_id = ?').get(guildId);
  },
  setPrefix: (guildId, prefix) => db.prepare('UPDATE guilds SET prefix = ? WHERE guild_id = ?').run(prefix, guildId),
  setVolume: (guildId, volume) => db.prepare('UPDATE guilds SET volume = ? WHERE guild_id = ?').run(volume, guildId),
  setDJRole: (guildId, roleId) => db.prepare('UPDATE guilds SET dj_role_id = ? WHERE guild_id = ?').run(roleId, guildId)
};
