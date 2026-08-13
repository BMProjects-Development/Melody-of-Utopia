ServerEvents.recipes(event => {
	
	const { kubejs } = event.recipes;

	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:stone_sword_head'), 
	  [
	    ' BA',
		' A ',
		'   '
	  ], 
	  {
		A: '#c:stones',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers');
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:stone_pickaxe_head'), 
	  [
	    ' AA',
		' BA',
		'   '
	  ], 
	  {
		A: '#c:stones',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers');
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:stone_axe_head'), 
	  [
	    'AA ',
		'AB ',
		'   '
	  ], 
	  {
		A: '#c:stones',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers');
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:stone_shovel_head'), 
	  [
	    ' BA',
		'   ',
		'   '
	  ], 
	  {
		A: '#c:stones',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers');
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:stone_hoe_head'), 
	  [
	    'AAB',
		'   ',
		'   '
	  ], 
	  {
		A: '#c:stones',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers');
	  
	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:transmitter'), 
	  [
	    'CBD',
		'BAB',
		'EBC'
	  ], 
	  {
		A: 'mou_tweaks:broken_transmitter',
		B: '#c:ingots/steel',
		C: '#c:bolts',
		D: '#c:hammers',
		E: '#c:files'
	  }).damageIngredient('#c:hammers').damageIngredient('#c:files');
	
	
})