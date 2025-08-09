const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('queue').setDescription('Show the song queue'),
  async execute({ client, interaction }) {
    const g = client.player.guilds.get(interaction.guildId);
    if (!g || g.queue.length === 0) return interaction.reply('Queue is empty.');
    const list = g.queue.slice(0, 15).map((t, i) => `${i + 1}. ${t.title}`).join('\n');
    return interaction.reply({ content: `Now playing: ${g.nowPlaying ? g.nowPlaying.title : 'Nothing'}\nQueue:\n${list}` });
  }
};
