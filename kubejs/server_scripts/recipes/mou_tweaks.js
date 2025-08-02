ServerEvents.recipes(event => {

	
	event.shapeless('mou_tweaks:dirty_iron_ingot', [
		'minecraft:raw_iron',
		'minecraft:raw_iron',
		'#c:coal',
		'mou_tweaks:fire_essence'
	])
	
	event.campfireCooking('mou_tweaks:fire_essence', 'minecraft:dandelion', 0.35, 600)
	
	event.stonecutting('mou_tweaks:stone_pickaxe_head', '#c:cobblestones')
	
	event.stonecutting('mou_tweaks:stone_axe_head', '#c:cobblestones')
	
	event.stonecutting('mou_tweaks:stone_sword_head', '#c:cobblestones')

	event.stonecutting('mou_tweaks:stone_shovel_head', '#c:cobblestones')

	event.stonecutting('mou_tweaks:stone_hoe_head', '#c:cobblestones')
	
	
})