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
		B: 'minecraft:copper_ingot',
		C: 'productivemetalworks:fire_brick'
	  }
	)
	
	
})