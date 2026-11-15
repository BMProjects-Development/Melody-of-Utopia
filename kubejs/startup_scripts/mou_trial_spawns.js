// CoolMadness 1.0.0 integration. Requires a full restart, not /reload.
// Never uncancel an event: other mods' spawn restrictions remain authoritative.
(function () {
  const NeoForge = Java.loadClass('net.neoforged.neoforge.common.NeoForge')
  const Priority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  const Consumer = Java.loadClass('java.util.function.Consumer')
  const Unlocks = Java.loadClass('org.bmp.coolmadness.event.MonsterUnlocks')
  const SpawnType = Java.loadClass('net.minecraft.world.entity.MobSpawnType')
  const Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const Load = Java.loadClass('net.neoforged.neoforge.event.level.LevelEvent$Load')
  const Potential = Java.loadClass('net.neoforged.neoforge.event.level.LevelEvent$PotentialSpawns')
  const Finalize = Java.loadClass('net.neoforged.neoforge.event.entity.living.FinalizeSpawnEvent')
  const MoreFiles = Java.loadClass('com.google.common.io.MoreFiles')
  const Platform = Java.loadClass('dev.architectury.platform.Platform')
  const Hashing = Java.loadClass('com.google.common.hash.Hashing')
  const trials = {
    'the_afterdark:afterdark': 'mou_dungeons_difuculty:afterdark_trial_chambers',
    'eternal_starlight:starlight': 'mou_dungeons_difuculty:starlight_trial_chambers'
  }
  let installed = false
  let errorReported = false

  function isLocalTrial(event) {
    if (event.getSpawnType() != SpawnType.TRIAL_SPAWNER) return false
    try {
      var level = event.getLevel().getLevel()
      var target = trials[String(level.dimension)]
      if (!target) return false
      var structure = level.registryAccess().registryOrThrow(Registries.STRUCTURE).get(ResourceLocation.parse(target))
      if (structure == null) return false
      // Exact piece containment, including Y. Do not use Difficulty+'s zone
      // cache here: its 4x4x16 cells can straddle the edge of a structure.
      var manager = level.structureManager()
      var pos = event.getEntity().blockPosition()
      var start = manager.getStructureAt(pos, structure)
      return start.isValid() && manager.structureHasPieceAt(pos, start)
    } catch (error) {
      if (!errorReported) {
        errorReported = true
        console.error('[MoU] Trial spawn scope failed; keeping CoolMadness restriction: ' + error)
      }
      return false
    }
  }

  // CoolMadness registers its singleton during mod construction. Defer until
  // all constructors have completed, before the server loads any worlds.
  NativeEvents.onEvent('net.neoforged.neoforge.event.server.ServerAboutToStartEvent', function () {
    if (installed) return
    var original = Unlocks.INSTANCE
    var bus = NeoForge.EVENT_BUS
    var added = []
    try {
      // unregister(Object) removes all annotated listeners of this singleton.
      // Pin the audited build: it has exactly these three NORMAL listeners,
      // receiveCanceled=false. A future build must be reviewed before wrapping.
      // Architectury provides the physical mods directory. Its getFilePaths()
      // returns a mounted resource root, which cannot be hashed as a JAR file.
      // Do not load File, java.nio or FML classes filtered by KubeJS.
      // Select String explicitly: KubeJS also converts strings to absolute Path,
      // which can select resolve(Path) and discard the physical mods directory.
      var path = Platform.getModsFolder()['resolve(java.lang.String)']('coolmadness-1.0.0.jar')
      var hash = String(MoreFiles.asByteSource(path, []).hash(Hashing.sha256()))
      if (hash != '9630bb4f42d3fb1ff134af5a981618beea716e876eaab6ff8ce291881e6dfe25') {
        throw new Error('CoolMadness build changed; re-audit MonsterUnlocks listeners')
      }
      // Java.cast uses InterfaceAdapter -> Context.callSync, which holds Rhino's
      // context lock before entering JS. new Consumer({accept: ...}) generates
      // JavaAdapter bytecode that bypasses that lock and races chunk workers.
      var load = Java.cast(Consumer, function (event) { original.onLevelLoad(event) })
      var potential = Java.cast(Consumer, function (event) { original.onPotentialSpawns(event) })
      var finalize = Java.cast(Consumer, function (event) {
        if (!isLocalTrial(event)) original.onFinalizeSpawn(event)
      })
      // Add all replacements first; on failure the original remains registered.
      bus.addListener(Priority.NORMAL, false, Load, load)
      added.push(load)
      bus.addListener(Priority.NORMAL, false, Potential, potential)
      added.push(potential)
      bus.addListener(Priority.NORMAL, false, Finalize, finalize)
      added.push(finalize)
      bus.unregister(original)
      installed = true
      console.info('[MoU] Scoped CoolMadness trial-spawner exception installed (2 copied structures)')
    } catch (error) {
      for (var k = 0; k < added.length; k++) bus.unregister(added[k])
      console.error('[MoU] Trial spawn integration unavailable; keeping original CoolMadness listeners: ' + error)
    }
  })
})()
