ServerEvents.recipes(event => {
	
	
	event.remove({output: 'hooked:wood_hook'})
	event.shaped(
	  Item.of('hooked:wood_hook'), 
	  [
	    'DCA',
		' BC',
		'B D'
	  ], 
	  {
		A: 'minecraft:wooden_pickaxe',
		B: '#c:strings',
		C: '#c:rods/wooden',
		D: '#c:bolts/wooden'
    })
	
	
	event.remove({output: 'hooked:iron_hook'})
	event.shaped(
	  Item.of('hooked:iron_hook'), 
	  [
	    'DCA',
		' BC',
		'B D'
	  ], 
	  {
		A: 'hooked:wood_hook',
		B: 'minecraft:chain',
		C: '#c:rods/iron',
		D: '#c:bolts/iron'
    })
	
	
})