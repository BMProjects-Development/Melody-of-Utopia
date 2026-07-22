ServerEvents.recipes(event => {

	
	event.shapeless('mou_tweaks:dirty_iron_ingot', [
		'minecraft:raw_iron',
		'minecraft:raw_iron',
		'#c:coal',
		'mou_tweaks:fire_essence'
	])
	
	event.campfireCooking('mou_tweaks:fire_essence', 'minecraft:dandelion', 0.35, 600)
	
	
})