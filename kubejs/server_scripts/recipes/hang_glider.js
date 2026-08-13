ServerEvents.recipes(event => {

	
	event.remove({output: 'hangglider:glider_framework'})
	event.shaped(
	  Item.of('hangglider:glider_framework'), 
	  [
	    'BCB',
		'CDC',
		'AAA'
	  ], 
	  {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:rods/iron',
		D: '#c:files'
	  }).damageIngredient('#c:files');
	
	
	event.remove({output: 'hangglider:glider_wing'})
	event.shaped(
	  Item.of('hangglider:glider_wing'), 
	  [
	    'D A',
		' AB',
		'ABC'
	  ], 
	  {
		A: '#c:rods/wooden',
		B: '#c:leathers',
		C: '#ytech:leather_strips',
		D: 'ytech:bone_needle'
	  }).damageIngredient('ytech:bone_needle');
	
	
})