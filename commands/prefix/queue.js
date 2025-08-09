module.exports = {
  name: 'queue',
  description: 'Queue - usage: !queue',
  async execute({ client, message }) {
    await client.commands.get('queue').execute({ client, interaction: { guildId: message.guild.id, reply: (c) => message.reply(c) } });
  }
};
