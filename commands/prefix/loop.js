module.exports = {
  name: 'loop',
  description: 'Loop - usage: !loop <none|track|queue>',
  async execute({ client, message, args }) {
    const mode = args[0];
    if (!['none','track','queue'].includes(mode)) return message.reply('Mode must be none, track, or queue');
    await client.commands.get('loop').execute({ client, interaction: { guildId: message.guild.id, options: { getString: () => mode }, reply: (c) => message.reply(c) } });
  }
};
