const { SlashCommandBuilder } = require('discord.js');
const play = require('play-dl');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Play a song (YouTube/Spotify/SoundCloud)')
    .addStringOption(o => o.setName('query').setDescription('Search term or URL').setRequired(true)),
  async execute({ client, interaction }) {
    await interaction.deferReply();
    const query = interaction.options.getString('query');
    const voiceChannel = interaction.member.voice.channel;
    if (!voiceChannel) return interaction.editReply('You must join a voice channel first.');

    const connection = await client.player.joinChannel(voiceChannel);
    const guildId = interaction.guildId;
    const settings = client.db.getGuild(guildId);
    const defaultVolume = (settings && settings.volume) ? settings.volume / 100 : 0.8;
    const g = await client.player.ensureGuild(guildId, defaultVolume);
    g.connection = connection;
    g.textChannel = interaction.channel;
    connection.subscribe(g.player);

    let info = null;
    try {
      if (play.yt_validate(query) === 'video') {
        const v = await play.video_info(query);
        info = { title: v.videoDetails.title, url: v.videoDetails.url, duration: v.videoDetails.durationInSec };
      } else {
        const results = await play.search(query, { limit: 5 });
        if (!results || results.length === 0) return interaction.editReply('No results found.');
        const first = results[0];
        info = { title: first.title, url: first.url, duration: first.durationInSec };
      }
    } catch (err) {
      console.error('search error', err);
      return interaction.editReply('Failed to search for that track.');
    }

    await client.player.enqueue(guildId, info);
    await client.player.playSong(guildId);
    return interaction.editReply(`Queued **${info.title}**`);
  }
};
