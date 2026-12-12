ServerEvents.recipes(event => {
	
	
	event.remove({output: 'fieldguide:field_guide'})
    event.shaped('fieldguide:field_guide', [
        'FBG',
        'EAC',
		'JDH'
    ], {
        A: 'minecraft:writable_book',
		B: 'minecraft:wheat_seeds',
		C: 'roots:moonglow_seeds',
		D: 'farm_and_charm:strawberry_seeds',
		E: 'toxony:nightshade_seeds',
		F: 'minecraft:birch_sapling',
		G: 'biomeswevegone:orange_birch_sapling',
		H: 'meadow:alpine_birch_sapling',
		J: 'biomeswevegone:red_birch_sapling'
    })
	
	
})