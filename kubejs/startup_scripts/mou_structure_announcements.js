// Cosmetic extension of Dungeon Difficulty 3.9.2 announcements, no new mod.
// Read its existing history after the server tick; never search world/structures.
(function () {
  const WeakHashMap = Java.loadClass('java.util.WeakHashMap')
  const Component = Java.loadClass('net.minecraft.network.chat.Component')
  const Style = Java.loadClass('net.minecraft.network.chat.Style')
  const TextColor = Java.loadClass('net.minecraft.network.chat.TextColor')
  const SubtitlePacket = Java.loadClass('net.minecraft.network.protocol.game.ClientboundSetSubtitleTextPacket')
  const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const SoundSource = Java.loadClass('net.minecraft.sounds.SoundSource')
  const Dust = Java.loadClass('net.minecraft.core.particles.DustParticleOptions')
  const Vector3f = Java.loadClass('org.joml.Vector3f')
  const settings = JSON.parse(JsonIO.readString('kubejs/config/mou_structure_announcements.json'))
  const regions = JSON.parse(JsonIO.readString('kubejs/config/mou_structure_rewards.json')).regions
  const seen = new WeakHashMap()
  let unavailable = false

  function decorate(player) {
    if (player.isSpectator()) return
    var dimension = String(player.serverLevel().dimension)
    var region = regions[dimension]
    if (!region) return
    var history = player.getLastDifficultyAnnouncements()
    if (history.isEmpty()) return
    var notice = history.get(history.size() - 1)
    var difficulty = notice.difficulty()
    var id = notice.matchId() == null ? '' : String(notice.matchId())
    var marker = notice.age() + '|' + notice.dimensionId() + '|' + id + '|' +
      String(notice.matchStart()) + '|' + difficulty.level()
    if (String(seen.get(player)) == marker) return
    seen.put(player, marker)
    // Ignore stale history when connecting, changing dimensions or enabling UI.
    var age = player.tickCount - notice.age()
    if (age < 0 || age > settings.maxAgeTicks || notice.dimensionId() != dimension ||
        difficulty.type().name != 'mou_exploration' || region.structures.indexOf(id) < 0) return
    var tier = difficulty.level()
    if (tier < 1 || tier > settings.tiers.length) return
    var cue = settings.tiers[tier - 1]
    var rgb = parseInt(cue.color.substring(1), 16)
    var message = Component.translatable(cue.message)
    // KubeJS hides/rewrites the int overload. Select TextColor explicitly.
    message.setStyle(Style.EMPTY['withColor(net.minecraft.network.chat.TextColor)'](TextColor.fromRgb(rgb)).withBold(tier == 5))
    // Keep DD's title (including generated names), timings and history intact.
    // Replace only the subtitle in the same server tick as the native notice.
    player.connection.send(new SubtitlePacket(message))
    if (settings.sound) {
      var sound = Registries.SOUND_EVENT.get(ResourceLocation.parse(cue.sound))
      if (sound != null) player.playNotifySound(sound, SoundSource.PLAYERS, cue.volume, cue.pitch)
    }
    if (settings.particles && cue.particles > 0) {
      var color = new Vector3f(((rgb >> 16) & 255) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255)
      var look = player.getLookAngle()
      player.serverLevel().sendParticles(player, new Dust(color, 0.8), false,
        player.getX() + look.x * 1.5, player.getY() + 1.2, player.getZ() + look.z * 1.5,
        cue.particles, 0.35, 0.3, 0.35, 0)
    }
  }

  NativeEvents.onEvent('net.neoforged.neoforge.event.tick.ServerTickEvent$Post', function (event) {
    if (!settings.enabled || unavailable) return
    try {
      var players = event.getServer().getPlayerList().getPlayers()
      for (var i = 0; i < players.size(); i++) decorate(players.get(i))
    } catch (error) {
      // Disable this cosmetic listener after one bridge failure, not 20 errors/s.
      // DD's own announcements keep working without this optional decoration.
      unavailable = true
      console.error('[MoU] Danger announcement decoration disabled; retaining Dungeon Difficulty UI: ' + error)
    }
  })
  console.info('[MoU] Registered five danger announcement styles (DD history, private sound/particles)')
})()
