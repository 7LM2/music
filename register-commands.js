require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v10');
const TOKEN = process.env.BOT_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;
if (!TOKEN || !CLIENT_ID || !GUILD_ID) return console.error('Set BOT_TOKEN, CLIENT_ID and GUILD_ID in .env');
const commands = [];
const slashPath = path.join(__dirname, 'commands', 'slash');
for (const file of fs.readdirSync(slashPath).filter(f => f.endsWith('.js'))) {
  const cmd = require(path.join(slashPath, file));
  commands.push(cmd.data.toJSON());
}
const rest = new REST({ version: '10' }).setToken(TOKEN);
(async () => {
  try {
    console.log('Registering commands...');
    await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), { body: commands });
    console.log('Registered.');
  } catch (err) { console.error(err); }
})();
