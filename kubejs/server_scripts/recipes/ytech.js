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
	
	
	event.remove({output: 'ytech:fire_pit'})
    event.shaped('ytech:fire_pit', [
        'AA',
        'BB'
    ], {
        A: 'mou_tweaks:bark',
        B: '#ytech:pebbles'
    })
	
	
	event.remove({output: 'ytech:thatch'})
	event.shapeless('ytech:thatch', [
		'ytech:grass_fibers',
		'ytech:grass_fibers',
		'ytech:grass_fibers',
		'ytech:grass_fibers'
	])
	
	
	event.remove({output: 'ytech:thatch_slab'})
	event.shapeless('2x ytech:thatch_slab', [
		'ytech:thatch',
		'ytech:thatch'
	])
	
	
	event.remove({output: 'ytech:grass_bed'})
    event.shaped('ytech:grass_bed', [
        'AA',
        'BB'
    ], {
        A: 'ytech:grass_fibers',
        B: 'ytech:thatch_slab'
    })
	
	event.remove({output: 'ytech:copper_plate'})
    event.shaped('ytech:copper_plate', [
        'AA',
        ' B'
    ], {
        A: 'minecraft:copper_ingot',
        B: '#c:hammers'
    }).damageIngredient('#c:hammers', 1)
	
	event.remove({output: 'ytech:copper_saw'})
    event.shaped('ytech:copper_saw', [
        'AA',
        'CB'
    ], {
		C: '#c:rods/wooden',
        A: 'minecraft:copper_ingot',
        B: '#c:hammers'
    }).damageIngredient('#c:hammers', 1)
	
	
})