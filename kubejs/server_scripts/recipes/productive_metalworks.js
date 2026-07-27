ServerEvents.recipes(event => {

	
	event.remove({output: 'productivemetalworks:liquid_heating_coil'})
	event.shaped(
	  Item.of('productivemetalworks:liquid_heating_coil'), 
	  [
	    'BBB',
		'BAB',
		'CCC'
	  ], 
	  {
		A: 'mou_tweaks:dirty_iron_ingot',
		B: '#c:ingots/bronze',
		C: 'productivemetalworks:fire_brick'
	  }
	)
	
	
})