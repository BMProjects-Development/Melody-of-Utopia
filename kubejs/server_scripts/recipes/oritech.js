ServerEvents.recipes(event => {

	
	event.remove({output: 'oritech:magnetic_coil'})
	event.shaped(
	  Item.of('2x oritech:magnetic_coil'), 
	  [
	    'BBB',
		'CAC',
		'BBB'
	  ], 
	  {
		A: 'eternal_starlight:aethersent_nugget',
		B: '#c:ingots/nickel',
		C: '#c:ingots/steel'
	  }
	)
	
	
})