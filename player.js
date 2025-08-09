const { joinVoiceChannel, createAudioPlayer, NoSubscriberBehavior, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const play = require('play-dl');

const guilds = new Map();

async function ensureGuild(guildId, defaultVolume = 0.8) {
  if (!guilds.has(guildId)) {
    const player = createAudioPlayer({ behaviors: { noSubscriber: NoSubscriberBehavior.Pause } });
    guilds.set(guildId, {
      connection: null,
      player,
      queue: [],
      loop: 'none',
      volume: defaultVolume,
      nowPlaying: null,
      textChannel: null
    });
  }
  return guilds.get(guildId);
}

async function joinChannel(voiceChannel) {
  const connection = joinVoiceChannel({
    channelId: voiceChannel.id,
    guildId: voiceChannel.guild.id,
    adapterCreator: voiceChannel.guild.voiceAdapterCreator
  });
  return connection;
}

async function enqueue(guildId, track) {
  const g = await ensureGuild(guildId);
  g.queue.push(track);
  return g.queue.length;
}

async function playSong(guildId) {
  const g = guilds.get(guildId);
  if (!g) return;
  if (g.player.state.status === AudioPlayerStatus.Playing) return;
  if (g.queue.length === 0) {
    setTimeout(() => {
      const cur = guilds.get(guildId);
      if (cur && cur.queue.length === 0 && cur.player.state.status !== AudioPlayerStatus.Playing) {
        try { cur.connection.destroy(); } catch (e) {}
        guilds.delete(guildId);
      }
    }, 120000);
    return;
  }

  const track = g.queue.shift();
  g.nowPlaying = track;

  try {
    const stream = await play.stream(track.url, { quality: 2, discordPlayerCompatibility: true });
    const resource = createAudioResource(stream.stream, { inputType: stream.type, inlineVolume: true });
    resource.volume.setVolume(g.volume ?? 0.8);
    g.player.play(resource);
    g.player.once(AudioPlayerStatus.Idle, () => {
      if (!g) return;
      if (g.loop === 'track') g.queue.unshift(track);
      else if (g.loop === 'queue') g.queue.push(track);
      setImmediate(() => playSong(guildId));
    });
  } catch (err) {
    console.error('playSong error', err);
    setImmediate(() => playSong(guildId));
  }
}

module.exports = { guilds, ensureGuild, joinChannel, enqueue, playSong };
