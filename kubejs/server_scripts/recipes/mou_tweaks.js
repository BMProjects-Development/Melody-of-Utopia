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
	  Item.of('mou_tweaks:stone_hammer_head'), 
	  [
	    'BA ',
		'A  ',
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
	  }).damageIngredient('#c:hammers', 5).damageIngredient('#c:files', 5);
	  
	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:copper_sword_head'), 
	  [
	    ' BA',
		' A ',
		'   '
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3);
	  
	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:copper_pickaxe_head'), 
	  [
	    ' AA',
		' BA',
		'   '
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3);
	  
	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:copper_axe_head'), 
	  [
	    'AA ',
		'AB ',
		'   '
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3);
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:copper_shovel_head'), 
	  [
	    ' BA',
		'   ',
		'   '
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3);
	
	
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:copper_hoe_head'), 
	  [
	    'AAB',
		'   ',
		'   '
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3);
	  
	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:bounty_tablet'), 
	  [
	    'ABA',
		'BCB',
		'ABA'
	  ], 
	  {
		A: '#c:plates/copper',
		B: '#minecraft:planks',
		C: 'minecraft:paper'
	  })
	  
	event.remove({output: 'mou_tweaks:anemometer'})	  
	event.recipes.kubejs.shaped(
	  Item.of('mou_tweaks:anemometer'), 
	  [
	    'CDC',
		'BAB',
		'EBE'
	  ], 
	  {
		A: 'minecraft:compass',
		B: 'minecraft:copper_ingot',
		C: '#c:rods/lead',
		D: '#c:hammers',
		E: '#c:bolts/copper'
	  }).damageIngredient('#c:hammers', 8);
	
	
})