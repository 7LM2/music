const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('skip').setDescription('Skip current track'),
  async execute({ client, interaction }) {
    const settings = client.db.getGuild(interaction.guildId);
    const djRoleId = settings?.dj_role_id;
    const member = interaction.member;
    if (djRoleId && !member.roles.cache.has(djRoleId) && !member.permissions.has(PermissionFlagsBits.ManageGuild)) {
      return interaction.reply({ content: 'You need the DJ role or Manage Server to skip.', ephemeral: true });
    }
    const g = client.player.guilds.get(interaction.guildId);
    if (!g || !g.player) return interaction.reply('Nothing is playing.');
    g.player.stop();
    return interaction.reply('Skipped.');
  }
};
