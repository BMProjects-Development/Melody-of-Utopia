ServerEvents.recipes(event => {
	
	
  const recipesToRemove = [
	'productivemetalworks:alloying/molten_steel',
	'productivemetalworks:blasting/fire_brick',
	
	'ytech:crafting_table',
	'ytech:furnace',
	'ytech:raw_hide',
	'ytech:oak_planks',
	'ytech:spruce_planks',
	'ytech:birch_planks',
	'ytech:jungle_planks',
	'ytech:acacia_planks',
	'ytech:dark_oak_planks',
	'ytech:mangrove_planks',
	'ytech:cherry_planks',
	'ytech:crimson_planks',
	'ytech:warped_planks',
	'ytech:bamboo_planks',
	'ytech:crushed_cassiterite',
	'ytech:crushed_copper',
	'ytech:crushed_galena',
	'ytech:crushed_gold',
	'ytech:crushed_iron',
	
	'roots:mortar/sugar_from_sugar_cane_1',
	'roots:mortar/sugar_from_sugar_cane_2',
	'roots:mortar/sugar_from_sugar_cane_3',
	'roots:mortar/sugar_from_sugar_cane_4',
	'roots:mortar/sugar_from_sugar_cane_5',
	'roots:mortar/bonemeal_from_bones',
	'roots:mortar/bonemeal_from_bones_2',
	'roots:mortar/bonemeal_from_bones_3',
	'roots:mortar/bonemeal_from_bones_4',
	'roots:mortar/bonemeal_from_bones_5',
	'roots:mortar/flint_from_gravel',
	'roots:mortar/flint_from_gravel_2',
	'roots:mortar/flint_from_gravel_3',
	'roots:mortar/flint_from_gravel_4',
	'roots:mortar/flint_from_gravel_5',
	
	'undergarden:stonecutter_from_shiverstone',
	'undergarden:stonecutter_from_depthrock',
	'undergarden:stonecutter_from_tremblecrust',
	
	'quark:tweaks/crafting/utility/bent/paper',
	'quark:tweaks/smelting/bone_meal_utility',
	'quark:building/chests/acacia_chest_wood',
	'quark:building/chests/oak_chest_wood',
	'quark:building/chests/dark_oak_chest_wood',
	'quark:building/chests/warped_chest_wood',
	'quark:building/chests/crimson_chest_wood',
	'quark:building/chests/bamboo_chest_wood',
	'quark:building/chests/spruce_chest_wood',
	'quark:building/chests/cherry_chest_wood',
	'quark:building/chests/mangrove_chest_wood',
	'quark:building/chests/birch_chest_wood',
	'quark:building/chests/jungle_chest_wood',
	'quark:world/crafting/woodsets/azalea/azalea_chest_wood',
	'quark:world/crafting/woodsets/blossom/blossom_chest_wood',
	'quark:world/crafting/woodsets/ancient/ancient_chest_wood',
	'quark:building/crafting/chests/mixed_chest',
	'quark:building/crafting/chests/mixed_chest_wood',
	
	'biomeswevegone:birch_planks_from_palo_verde_logs',
	
	'sophisticatedstorage:acacia_chest',
	'sophisticatedstorage:birch_chest',
	'sophisticatedstorage:crimson_chest',
	'sophisticatedstorage:dark_oak_chest',
	'sophisticatedstorage:jungle_chest',
	'sophisticatedstorage:oak_chest',
	'sophisticatedstorage:generic_chest',
	'sophisticatedstorage:spruce_chest',
	'sophisticatedstorage:warped_chest',
	'sophisticatedstorage:mangrove_chest',
	'sophisticatedstorage:cherry_chest',
	'sophisticatedstorage:bamboo_chest',
	'sophisticatedstorage:generic_barrel',
	'sophisticatedstorage:acacia_barrel',
	'sophisticatedstorage:birch_barrel',
	'sophisticatedstorage:crimson_barrel',
	'sophisticatedstorage:dark_oak_barrel',
	'sophisticatedstorage:jungle_barrel',
	'sophisticatedstorage:oak_barrel',
	'sophisticatedstorage:spruce_barrel',
	'sophisticatedstorage:warped_barrel',
	'sophisticatedstorage:mangrove_barrel',
	'sophisticatedstorage:cherry_barrel',
	'sophisticatedstorage:bamboo_barrel',
	
	'meadow:cooking_pot/roasted_buffalo_ham',
	
	'grapplemod:grapplebow',
	'grapplemod:launcher',
	
	'eternal_starlight:drying/leather_from_rotten_flesh',
	'eternal_starlight:drying/dried_kelp'
  ]
  
  recipesToRemove.forEach(id => {
    event.remove({id: id})
  })
  
  
})