ServerEvents.recipes(event => {

	
	event.remove({output: 'refurbished_furniture:wrench'})
	event.shaped(
	  Item.of('refurbished_furniture:wrench'), 
	  [
	    'EAB',
		'CAA',
		'DCF'
	  ], 
	  {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:strings',
		D: '#ytech:leather_strips',
		E: '#c:hammers',
		F: '#c:files'
	  }).damageIngredient('#c:hammers').damageIngredient('#c:files');
	
	
})