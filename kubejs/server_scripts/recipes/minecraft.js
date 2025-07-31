ServerEvents.recipes(event => {

	
	event.remove({output: 'minecraft:wooden_pickaxe'})
	event.shapeless('minecraft:wooden_pickaxe', [
		'#c:rods/wooden',
		'#roots:barks',
		'#roots:barks',
		'#roots:barks'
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
	
	
})