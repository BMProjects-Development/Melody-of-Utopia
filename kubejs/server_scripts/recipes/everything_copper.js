ServerEvents.recipes(event => {
	
	
	event.remove({output: 'everythingcopper:copper_pickaxe'})
	event.shapeless('everythingcopper:copper_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:copper_pickaxe_head'
	])
	
	event.remove({output: 'everythingcopper:copper_axe'})
	event.shapeless('everythingcopper:copper_axe', [
		'#c:rods/wooden',
		'mou_tweaks:copper_axe_head'
	])
	
	event.remove({output: 'everythingcopper:copper_sword'})
	event.shapeless('everythingcopper:copper_sword', [
		'#c:rods/wooden',
		'mou_tweaks:copper_sword_head'
	])
	
	event.remove({output: 'everythingcopper:copper_shovel'})
	event.shapeless('everythingcopper:copper_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:copper_shovel_head'
	])
	
	event.remove({output: 'everythingcopper:copper_hoe'})
	event.shapeless('everythingcopper:copper_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:copper_hoe_head'
	])

	
})