const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('now').setDescription('Show now playing'),
  async execute({ client, interaction }) {
    const g = client.player.guilds.get(interaction.guildId);
    if (!g || !g.nowPlaying) return interaction.reply('Nothing is playing.');
    return interaction.reply(`Now playing: **${g.nowPlaying.title}**`);
  }
};
