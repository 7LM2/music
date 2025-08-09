module.exports = {
  name: 'skip',
  description: 'Skip - usage: !skip',
  async execute({ client, message }) {
    await client.commands.get('skip').execute({ client, interaction: { guildId: message.guild.id, member: message.member, reply: (c) => message.reply(c) } });
  }
};
