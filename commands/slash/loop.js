const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('loop')
    .setDescription('Set loop mode')
    .addStringOption(o => o.setName('mode').setRequired(true).addChoices(
      { name: 'none', value: 'none' },
      { name: 'track', value: 'track' },
      { name: 'queue', value: 'queue' }
    )),
  async execute({ client, interaction }) {
    const mode = interaction.options.getString('mode');
    const g = client.player.guilds.get(interaction.guildId);
    if (!g) return interaction.reply('Nothing is playing.');
    g.loop = mode;
    return interaction.reply(`Loop mode set to **${mode}**`);
  }
};
