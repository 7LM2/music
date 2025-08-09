const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('settings')
    .setDescription('Guild settings: prefix, default volume, DJ role')
    .addSubcommand(s => s.setName('prefix').setDescription('Set guild prefix').addStringOption(o => o.setName('value').setRequired(true)))
    .addSubcommand(s => s.setName('volume').setDescription('Set default volume (0-150)').addIntegerOption(o => o.setName('value').setRequired(true)))
    .addSubcommand(s => s.setName('dj').setDescription('Set DJ role').addRoleOption(o => o.setName('role').setRequired(true)))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute({ client, interaction }) {
    const sub = interaction.options.getSubcommand();
    if (sub === 'prefix') {
      const val = interaction.options.getString('value');
      client.db.setPrefix(interaction.guildId, val);
      return interaction.reply(`Prefix set to \`${val}\``);
    }
    if (sub === 'volume') {
      const val = interaction.options.getInteger('value');
      if (val < 0 || val > 150) return interaction.reply('Volume must be between 0 and 150.');
      client.db.setVolume(interaction.guildId, val);
      return interaction.reply(`Default volume set to ${val}%`);
    }
    if (sub === 'dj') {
      const role = interaction.options.getRole('role');
      client.db.setDJRole(interaction.guildId, role.id);
      return interaction.reply(`DJ role set to ${role.name}`);
    }
  }
};
