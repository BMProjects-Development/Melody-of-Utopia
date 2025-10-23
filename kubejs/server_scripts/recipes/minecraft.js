ServerEvents.recipes(event => {


	event.shapeless('minecraft:stick', [
		'roots:wildroot',
		'roots:wildroot'
	])
	
	event.remove({output: 'minecraft:wooden_pickaxe'})
	event.shapeless('minecraft:wooden_pickaxe', [
		'#c:rods/wooden',
		'#roots:barks',
		'#roots:barks',
		'#roots:barks'
	])
	
	
	event.remove({output: 'minecraft:wooden_axe'})
	event.shapeless('minecraft:wooden_axe', [
		'#c:rods/wooden',
		'#roots:barks',
		'#roots:barks',
		'#roots:barks'
	])
	
	event.remove({output: 'minecraft:stone_pickaxe'})
	event.shapeless('minecraft:stone_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:stone_axe'})
	event.shapeless('minecraft:stone_axe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_axe_head'
	])
	
	event.remove({output: 'minecraft:stone_sword'})
	event.shapeless('minecraft:stone_sword', [
		'#c:rods/wooden',
		'mou_tweaks:stone_sword_head'
	])
	
	event.remove({output: 'minecraft:stone_shovel'})
	event.shapeless('minecraft:stone_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:stone_shovel_head'
	])
	
	event.remove({output: 'minecraft:stone_hoe'})
	event.shapeless('minecraft:stone_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_hoe_head'
	])
	
	event.remove({output: 'minecraft:iron_pickaxe'})
	event.shapeless('minecraft:iron_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:iron_axe'})
	event.shapeless('minecraft:iron_axe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_axe_head'
	])
	
	event.remove({output: 'minecraft:iron_sword'})
	event.shapeless('minecraft:iron_sword', [
		'#c:rods/wooden',
		'mou_tweaks:iron_sword_head'
	])
	
	event.remove({output: 'minecraft:iron_shovel'})
	event.shapeless('minecraft:iron_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:iron_shovel_head'
	])
	
	event.remove({output: 'minecraft:iron_hoe'})
	event.shapeless('minecraft:iron_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_hoe_head'
	])
	
	event.remove({output: 'minecraft:golden_pickaxe'})
	event.shapeless('minecraft:golden_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:golden_axe'})
	event.shapeless('minecraft:golden_axe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_axe_head'
	])
	
	event.remove({output: 'minecraft:golden_sword'})
	event.shapeless('minecraft:golden_sword', [
		'#c:rods/wooden',
		'mou_tweaks:golden_sword_head'
	])
	
	event.remove({output: 'minecraft:golden_shovel'})
	event.shapeless('minecraft:golden_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:golden_shovel_head'
	])
	
	event.remove({output: 'minecraft:golden_hoe'})
	event.shapeless('minecraft:golden_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_hoe_head'
	])
	
	event.remove({output: 'minecraft:furnace'})
	event.shaped(
	  Item.of('minecraft:furnace'), 
	  [
	    'BBB',
		'BAB',
		'BBB'
	  ], 
	  {
		A: 'minecraft:campfire',
		B: '#c:cobblestones'
	  }
	)
	
	event.remove({output: 'minecraft:crafting_table'})
	event.shapeless('minecraft:crafting_table', [
		'mou_tweaks:dirty_iron_ingot',
		'#minecraft:planks',
		'#minecraft:logs',
		'#minecraft:logs'
	])
	
	event.shapeless('minecraft:flint', [
		'#c:gravels',
		'#c:gravels',
		'#c:gravels'
	])
	
	
	event.remove({output: 'minecraft:stonecutter'})
	event.shaped(
	  Item.of('minecraft:stonecutter'), 
	  [
	    '   ',
		' A ',
		'BBB'
	  ], 
	  {
		A: 'minecraft:flint',
		B: '#c:cobblestones'
	  }
	)
	
	
})