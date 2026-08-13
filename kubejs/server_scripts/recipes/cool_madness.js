ServerEvents.recipes(event => {

	
	event.shaped(
	  Item.of('coolmadness:charm_of_melody'), 
	  [
	    ' A ',
		'CBC',
		'ECD'
	  ], 
	  {
		A: 'mou_tweaks:charm_of_melody_broken',
		B: '#c:ender_pearls',
		C: '#c:plates/bronze',
		D: '#c:hammers',
		E: '#c:files'
	  }).damageIngredient('#c:hammers').damageIngredient('#c:files');
	
	
})