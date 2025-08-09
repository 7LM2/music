const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('shuffle').setDescription('Shuffle the queue'),
  async execute({ client, interaction }) {
    const settings = client.db.getGuild(interaction.guildId);
    const djRoleId = settings?.dj_role_id;
    const member = interaction.member;
    if (djRoleId && !member.roles.cache.has(djRoleId) && !member.permissions.has(PermissionFlagsBits.ManageGuild)) {
      return interaction.reply({ content: 'You need the DJ role or Manage Server to shuffle.', ephemeral: true });
    }
    const g = client.player.guilds.get(interaction.guildId);
    if (!g || g.queue.length === 0) return interaction.reply('Queue is empty.');
    for (let i = g.queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [g.queue[i], g.queue[j]] = [g.queue[j], g.queue[i]];
    }
    return interaction.reply('Shuffled the queue.');
  }
};
