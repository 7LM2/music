module.exports = {
  name: 'volume',
  description: 'Volume - usage: !volume <0-150>',
  async execute({ client, message, args }) {
    const amt = parseInt(args[0], 10);
    if (isNaN(amt)) return message.reply('Provide a number 0-150');
    await client.commands.get('volume').execute({ client, interaction: { guildId: message.guild.id, member: message.member, options: { getInteger: () => amt }, reply: (c) => message.reply(c) } });
  }
};
