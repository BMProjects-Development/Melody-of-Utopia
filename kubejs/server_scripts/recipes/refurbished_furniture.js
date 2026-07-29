ServerEvents.recipes(event => {

	
	event.remove({output: 'refurbished_furniture:wrench'})
	event.shaped(
	  Item.of('refurbished_furniture:wrench'), 
	  [
	    ' AB',
		'CAA',
		'DC '
	  ], 
	  {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:strings',
		D: '#ytech:leather_strips'
	  }
	)
	
	
})