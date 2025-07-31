ServerEvents.recipes(event => {
	
	event.shaped(
	  Item.of('caupona:loaf_bowl', 3), 
	  [
	    '   ',
		'B B',
		' B '
	  ], 
	  {
		B: 'caupona:loaf'
	  }
	)
	
	event.shaped(
	  Item.of('caupona:loaf_bowl', 2), 
	  [
	    '   ',
		'A A',
		' A '
	  ], 
	  {
		A: 'minecraft:bread',
	  }
	)
	
})