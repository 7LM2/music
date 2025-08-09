require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection, Partials } = require('discord.js');
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v10');
const db = require('./db');

const TOKEN = process.env.BOT_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID || null;
const DEFAULT_PREFIX = process.env.PREFIX || '!';
if (!TOKEN || !CLIENT_ID) {
  console.error('Missing BOT_TOKEN or CLIENT_ID in .env');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel]
});

client.commands = new Collection(); // slash
client.prefixCommands = new Collection(); // prefix
client.player = require('./player');
client.db = db;

// Load slash commands
const slashPath = path.join(__dirname, 'commands', 'slash');
const slashCommands = [];
if (fs.existsSync(slashPath)) {
  for (const file of fs.readdirSync(slashPath).filter(f => f.endsWith('.js'))) {
    const cmd = require(path.join(slashPath, file));
    client.commands.set(cmd.data.name, cmd);
    slashCommands.push(cmd.data.toJSON());
  }
}

// Load prefix commands
const prefixPath = path.join(__dirname, 'commands', 'prefix');
if (fs.existsSync(prefixPath)) {
  for (const file of fs.readdirSync(prefixPath).filter(f => f.endsWith('.js'))) {
    const pcmd = require(path.join(prefixPath, file));
    client.prefixCommands.set(pcmd.name, pcmd);
  }
}

// Register slash commands either globally or to a guild (fast)
(async () => {
  try {
    const rest = new REST({ version: '10' }).setToken(TOKEN);
    if (GUILD_ID) {
      console.log('Registering guild (fast) slash commands...');
      await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), { body: slashCommands });
      console.log('Guild slash commands registered.');
    } else {
      console.log('Registering global slash commands (may take up to 1 hour)...');
      await rest.put(Routes.applicationCommands(CLIENT_ID), { body: slashCommands });
      console.log('Global slash commands registered.');
    }
  } catch (err) {
    console.error('Failed to register slash commands', err);
  }
})();

// Message (prefix) handler with per-guild prefix
client.on('messageCreate', async (message) => {
  if (message.author.bot || !message.guild) return;
  const settings = client.db.getGuild(message.guild.id);
  const prefix = settings.prefix || DEFAULT_PREFIX;
  if (!message.content.startsWith(prefix)) return;
  const args = message.content.slice(prefix.length).trim().split(/ +/g);
  const cmdName = args.shift().toLowerCase();
  const cmd = client.prefixCommands.get(cmdName);
  if (!cmd) return;
  try {
    await cmd.execute({ client, message, args, settings });
  } catch (err) {
    console.error(err);
    message.reply('There was an error while executing that command.');
  }
});

// Slash command handler
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;
  const cmd = client.commands.get(interaction.commandName);
  if (!cmd) return;
  try {
    await cmd.execute({ client, interaction });
  } catch (err) {
    console.error(err);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: 'Error while executing command', ephemeral: true });
    } else {
      await interaction.reply({ content: 'Error while executing command', ephemeral: true });
    }
  }
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

process.on('unhandledRejection', (err) => console.error('Unhandled rejection:', err));

client.login(TOKEN);
