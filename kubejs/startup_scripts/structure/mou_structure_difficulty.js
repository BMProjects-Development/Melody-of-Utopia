(function () {
	
  const API = Java.loadClass('net.pixeldreamstudios.difficultyplus.api.DifficultyPlusAPI')
  const Resolver = Java.loadClass('net.pixeldreamstudios.difficultyplus.api.LevelResolver')
  const OptionalInt = Java.loadClass('java.util.OptionalInt')
  const Objects = Java.loadClass('java.util.Objects')
  const Random = Java.loadClass('java.util.Random')
  
  const targets = {
    "the_afterdark:afterdark": [
      "minecraft:ancient_city",
      "minecraft:mineshaft",
      "toxony:large_silver_mine",
      "toxony:lost_silver_mine",
      "mou_dungeons_difuculty:afterdark_old_experiment_house",
      "mou_dungeons_difuculty:afterdark_old_adventure_guild",
      "mou_dungeons_difuculty:afterdark_barrow",
      "mou_dungeons_difuculty:afterdark_trial_chambers",
      "underground_bunkers:underground_bunker",
      "dungeons_arise:fishing_hut"
    ],
    "eternal_starlight:starlight": [
      "eternal_starlight:stranghoul_den",
      "eternal_starlight:golem_forge",
      "eternal_starlight:cursed_garden",
      "mou_dungeons_difuculty:starlight_iceologer_cabin",
      "mou_dungeons_difuculty:starlight_illusioner_shack",
      "mou_dungeons_difuculty:starlight_illusioner_training_grounds",
      "mou_dungeons_difuculty:starlight_aspen_manor_1",
      "mou_dungeons_difuculty:starlight_aspen_manor_2",
      "mou_dungeons_difuculty:starlight_trial_chambers",
      "dungeons_arise:lighthouse",
      "dungeons_arise:abandoned_temple"
    ]
  }
  
  let resolutionErrorReported = false

  function bucket(identity) {
    return new Random(Objects.hashCode(identity)).nextInt(100)
  }

  API.registerLevelResolver(Java.cast(Resolver, function (context) {
	  
      try {
        if (context.difficulty() != 'mou_exploration' || context.min() != 1 || context.max() != 5) {
          return OptionalInt.empty()
        }

        var level = context.level()
        var dimension = String(level.dimension)
        var selected = targets[dimension]
        var id = String(context.key().structureId())
		
        if (!selected || selected.indexOf(id) < 0) {
          return OptionalInt.empty()
        }
        var identity = 'mou-structures-v1|' + dimension + '|' +
          String(level.getSeed()) + '|' + String(context.key().encode())
        var roll = bucket(identity)
        return OptionalInt.of(roll < 45 ? 1 : roll < 75 ? 2 : roll < 90 ? 3 : roll < 98 ? 4 : 5)
      } catch (error) {
        if (!resolutionErrorReported) {
          resolutionErrorReported = true
          console.error('[MoU] Weighted structure resolver failed; using Difficulty+ fallback: ' + error)
        }
        return OptionalInt.empty()
      }
  }))
  
  console.info('[MoU] Registered structure danger weights: 45/30/15/8/2 (Difficulty+ API)')
  
  
})()
