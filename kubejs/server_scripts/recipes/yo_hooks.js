ServerEvents.recipes(event => {

	
	event.remove({output: 'yo_hooks:iron_hook_head'})
	event.shaped(
	  Item.of('yo_hooks:iron_hook_head'), 
	  [
	    'AA ',
		'ABD',
		' CB'
	  ], 
	  {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
    }).damageIngredient('#c:hammers').damageIngredient('#c:files');
	
	
	event.remove({output: 'yo_hooks:gold_hook_head'})
	event.shaped(
	  Item.of('yo_hooks:gold_hook_head'), 
	  [
	    'AA ',
		'ABD',
		' CB'
	  ], 
	  {
		A: '#c:plates/gold',
		B: '#c:bolts/gold',
		C: '#c:hammers',
		D: '#c:files'
    }).damageIngredient('#c:hammers').damageIngredient('#c:files');
	
	
})