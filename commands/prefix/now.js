module.exports = {
  name: 'now',
  description: 'Now - usage: !now',
  async execute({ client, message }) {
    await client.commands.get('now').execute({ client, interaction: { guildId: message.guild.id, reply: (c) => message.reply(c) } });
  }
};
