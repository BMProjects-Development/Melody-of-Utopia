// LootJS 3.7.0 + Difficulty+ 1.0.6. Extra rewards use the actual danger level.
// Root tables only: nested helpers must never receive a second bonus roll.
(function () {
  const API = Java.loadClass('net.pixeldreamstudios.difficultyplus.api.DifficultyPlusAPI')
  const Params = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParams')
  const BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
  const Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const ItemScaling = Java.loadClass('net.dungeon_difficulty.logic.ItemScaling')
  const data = JSON.parse(JsonIO.readString('kubejs/config/mou_structure_rewards.json'))
  let errorReported = false

  // Use Minecraft's seeded loot RNG, never Math.random or a global generator.
  function choose(pool, tier, random) {
    var available = pool.filter(function (entry) { return entry.minTier <= tier && (entry.maxTier == null || entry.maxTier >= tier) })
    var total = available.reduce(function (sum, entry) { return sum + entry.weight }, 0)
    if (!total) return null
    var roll = random.nextInt(total)
    for (var i = 0; i < available.length; i++) {
      roll -= available[i].weight
      if (roll < 0) return available[i]
    }
    return null
  }

  // Keep declarations outside try: this Rhino build does not reliably hoist
  // block-local function declarations across repeated Java callback invocations.
  function roll(prepared, poolName, chance, count, tier, random, level, pos, table) {
    if (chance <= 0 || random.nextFloat() >= chance) return
    for (var i = 0; i < count; i++) {
      var entry = choose(data.pools[poolName], tier, random)
      if (entry == null) continue
      var amount = entry.min + random.nextInt(entry.max - entry.min + 1)
      var stack = Item.of(entry.id, amount)
      // LootJS runs after global modifiers. Explicitly scale new gear;
      // DD's own whitelist and isScaled guard remain authoritative.
      // KubeJS implicit type conversions make DD's two four-argument overloads
      // ambiguous. Select the BlockPos + loot-table overload explicitly.
      ItemScaling['scale(net.minecraft.world.item.ItemStack,net.minecraft.server.level.ServerLevel,net.minecraft.core.BlockPos,net.minecraft.resources.ResourceLocation)'](stack, level, pos, ResourceLocation.parse(table))
      prepared.push(stack)
    }
  }

  LootJS.modifiers(function (event) {
    // Register once per root table, even when it is shared by both dimensions.
    var tables = []
    Object.keys(data.regions).forEach(function (dimension) {
      data.regions[dimension].tables.forEach(function (table) {
        if (tables.indexOf(table) < 0) tables.push(table)
      })
    })
    tables.forEach(function (table) {
      event.addTableModifier(table).customAction(function (context, loot) {
        try {
          var level = context.getLevel()
          var region = data.regions[String(level.dimension)]
          if (!region || region.tables.indexOf(table) < 0) return
          // No fallback to player position or (0,0,0) for missing loot origins.
          var origin = context.getParamOrNull(Params.ORIGIN)
          if (origin == null) return
          // Vault preview has no player. Bonus items belong to actual unlocks.
          var vault = (data.vaultTables && data.vaultTables[table]) ||
            (table == 'minecraft:chests/trial_chambers/reward' ? 'normal' :
            table == 'minecraft:chests/trial_chambers/reward_ominous' ? 'ominous' : null)
          if (vault != null && context.getParamOrNull(Params.THIS_ENTITY) == null) return
          var pos = BlockPos.containing(origin)
          var zone = API.zoneAt(level, pos)
          if (zone.isEmpty()) return
          var value = zone.get()
          if (value.difficulty() != 'mou_exploration' || value.structureId().isEmpty()) return
          var structureId = String(value.structureId().get())
          if (region.structures.indexOf(structureId) < 0) return
          var structure = level.registryAccess().registryOrThrow(Registries.STRUCTURE).get(ResourceLocation.parse(structureId))
          // Check the actual piece and Y, independently of the zone API cache.
          if (structure == null) return
          var manager = level.structureManager()
          var start = manager.getStructureAt(pos, structure)
          if (!start.isValid() || !manager.structureHasPieceAt(pos, start)) return
          var tier = value.zoneLevel()
          if (tier < 1 || tier > 5) return
          var chances = data.tiers[tier - 1]
          var random = context.getRandom()
          var prepared = []
          if (vault != null) {
            var vaultReward = data.vaults[vault]
            // Keyed vaults always add modded rewards; low-tier copper is phased
            // out at III. Preserve native keys/core and the single diamond roll.
            roll(prepared, 'vault_' + region.region, 1, vaultReward.rolls, tier, random, level, pos, table)
            roll(prepared, 'supplies_' + region.region, chances.supplyChance, chances.supplyRolls, tier, random, level, pos, table)
            roll(prepared, 'artifacts', vaultReward.artifactChance[tier - 1], 1, tier, random, level, pos, table)
          } else {
            roll(prepared, 'supplies_' + region.region, chances.supplyChance, chances.supplyRolls, tier, random, level, pos, table)
            roll(prepared, 'materials_' + region.region, chances.materialChance, 1, tier, random, level, pos, table)
            roll(prepared, 'equipment_' + region.region, chances.equipmentChance, 1, tier, random, level, pos, table)
            roll(prepared, 'artifacts', chances.artifactChance, 1, tier, random, level, pos, table)
          }
          // Prepare everything before mutating the existing generated loot.
          for (var i = 0; i < prepared.length; i++) loot.addItem(prepared[i])
        } catch (error) {
          if (!errorReported) {
            errorReported = true
            console.error('[MoU] Structure bonus loot failed; retaining base loot: ' + error)
          }
        }
      })
    })
    console.info('[MoU] Registered level-aware structure rewards for ' + tables.length + ' root loot tables')
  })
})()
