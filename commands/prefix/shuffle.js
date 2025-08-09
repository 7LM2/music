module.exports = {
  name: 'shuffle',
  description: 'Shuffle - usage: !shuffle',
  async execute({ client, message }) {
    await client.commands.get('shuffle').execute({ client, interaction: { guildId: message.guild.id, member: message.member, reply: (c) => message.reply(c) } });
  }
};
