ServerEvents.recipes(event => {

	
	event.remove({output: 'hangglider:glider_framework'})
	event.shaped(
	  Item.of('hangglider:glider_framework'), 
	  [
	    'BCB',
		'C C',
		'AAA'
	  ], 
	  {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:rods/iron'
	  }
	)
	
	
	event.remove({output: 'hangglider:glider_wing'})
	event.shaped(
	  Item.of('hangglider:glider_wing'), 
	  [
	    '  A',
		' AB',
		'ABC'
	  ], 
	  {
		A: '#c:rods/wooden',
		B: '#c:leathers',
		C: '#ytech:leather_strips'
	  }
	)
	
	
})