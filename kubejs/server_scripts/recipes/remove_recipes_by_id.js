ServerEvents.recipes(event => {
	
	
  const recipesToRemove = [
	'productivemetalworks:alloying/molten_steel',
	'productivemetalworks:blasting/fire_brick',
	
	'ytech:crafting_table',
	'ytech:furnace',
	'ytech:raw_hide',
	'ytech:axe_head_sand_mold',
	'ytech:unfired_axe_head_mold',
	'ytech:axe_head_clay_mold_from_smelting',
	'ytech:hammer_head_sand_mold',
	'ytech:unfired_hammer_head_mold',
	'ytech:hammer_head_clay_mold_from_smelting',
	'ytech:unfired_ingot_mold',
	'ytech:ingot_clay_mold_from_smelting',
	'ytech:pickaxe_head_sand_mold',
	'ytech:unfired_pickaxe_head_mold',
	'ytech:pickaxe_head_clay_mold_from_smelting',
	'ytech:sword_blade_sand_mold',
	'ytech:unfired_sword_blade_mold',
	'ytech:sword_blade_clay_mold_from_smelting',
	'ytech:axe_head_pattern',
	'ytech:hammer_head_pattern',
	'ytech:ingot_pattern',
	'ytech:pickaxe_head_pattern',
	'ytech:sword_blade_pattern',
	'ytech:copper_axe_head_part_from_mold',
	'ytech:copper_pickaxe_head_part_from_mold',
	'ytech:copper_sword_blade_part_from_mold',
	'ytech:gold_axe_head_part_from_mold',
	'ytech:gold_pickaxe_head_part_from_mold',
	'ytech:gold_sword_blade_part_from_mold',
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
	
	'biomeswevegone:birch_planks_from_palo_verde_logs'
  ]
  
  recipesToRemove.forEach(id => {
    event.remove({id: id})
  })
  
  
})