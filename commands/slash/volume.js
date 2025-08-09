const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('volume')
    .setDescription('Set player volume (0-150)')
    .addIntegerOption(o => o.setName('amount').setDescription('Volume percent').setRequired(true)),
  async execute({ client, interaction }) {
    const amt = interaction.options.getInteger('amount');
    if (amt < 0 || amt > 150) return interaction.reply('Volume must be between 0 and 150.');
    const settings = client.db.getGuild(interaction.guildId);
    const djRoleId = settings?.dj_role_id;
    const member = interaction.member;
    if (djRoleId && !member.roles.cache.has(djRoleId) && !member.permissions.has(PermissionFlagsBits.ManageGuild)) {
      return interaction.reply({ content: 'You need the DJ role or Manage Server to change volume.', ephemeral: true });
    }
    const g = client.player.guilds.get(interaction.guildId);
    if (!g) return interaction.reply('Nothing is playing.');
    g.volume = Math.max(0, Math.min(2, amt / 100));
    if (g.player.state.resource?.volume) g.player.state.resource.volume.setVolume(g.volume);
    client.db.setVolume(interaction.guildId, amt);
    return interaction.reply(`Volume set to ${amt}%`);
  }
};
