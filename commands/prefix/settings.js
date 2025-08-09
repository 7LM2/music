module.exports = {
  name: 'settings',
  description: 'Settings - usage: !settings <prefix|volume|dj> <value>',
  async execute({ client, message, args }) {
    const sub = args[0];
    if (!sub) return message.reply('Usage: settings <prefix|volume|dj> <value>');
    if (sub === 'prefix') {
      const val = args[1];
      client.db.setPrefix(message.guild.id, val);
      return message.reply(`Prefix set to ${val}`);
    }
    if (sub === 'volume') {
      const val = parseInt(args[1],10);
      if (isNaN(val)) return message.reply('Provide a number');
      client.db.setVolume(message.guild.id, val);
      return message.reply(`Default volume set to ${val}%`);
    }
    if (sub === 'dj') {
      const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[1]);
      if (!role) return message.reply('Provide a role mention or ID');
      client.db.setDJRole(message.guild.id, role.id);
      return message.reply(`DJ role set to ${role.name}`);
    }
  }
};
