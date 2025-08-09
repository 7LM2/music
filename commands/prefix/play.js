module.exports = {
  name: 'play',
  description: 'Play - usage: !play <query>',
  async execute({ client, message, args }) {
    const query = args.join(' ');
    if (!query) return message.reply('Usage: play <search or url>');
    const fake = {
      client,
      interaction: {
        guildId: message.guild.id,
        member: message.member,
        channel: message.channel,
        options: { getString: () => query },
        deferReply: async () => {},
        editReply: async (m) => { await message.reply(m); }
      }
    };
    await client.commands.get('play').execute(fake);
  }
};
