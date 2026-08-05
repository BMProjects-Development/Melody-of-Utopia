ServerEvents.recipes(event => {

	
	event.remove({output: '#c:mortar_and_pestles'})
	
	event.remove({output: 'ytech:stone_hammer'})
	
	
	event.remove({output: 'ytech:crafting_workspace'})
    event.shaped('ytech:crafting_workspace', [
        'AA',
        'BB'
    ], {
        A: 'ytech:grass_twine',
        B: 'mou_tweaks:bark'
    })	
	
	
})