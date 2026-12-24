ServerEvents.recipes(event => {
	
	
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
	
	
	event.remove({output: 'ytech:stone_hammer'})
	event.shapeless('ytech:stone_hammer', [
		'#c:rods/wooden',
		'mou_tweaks:stone_hammer_head'
	])
	
	
	event.remove({id: 'ytech:tin_pickaxe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:tin_pickaxe_head_part'),
	  [
	    ' AA',
		' BA',
		'   '
	  ],
	  {
		A: '#c:plates/tin',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:tin_pickaxe_head_part');

	event.remove({output: 'ytech:tin_pickaxe'})
	event.shapeless('ytech:tin_pickaxe', [
		'#c:rods/wooden',
		'ytech:tin_pickaxe_head_part'
	]).id('ytech:tin_pickaxe')

	event.remove({id: 'ytech:tin_axe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:tin_axe_head_part'),
	  [
	    'AA ',
		'AB ',
		'   '
	  ],
	  {
		A: '#c:plates/tin',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:tin_axe_head_part');

	event.remove({output: 'ytech:tin_axe'})
	event.shapeless('ytech:tin_axe', [
		'#c:rods/wooden',
		'ytech:tin_axe_head_part'
	]).id('ytech:tin_axe')

	event.remove({id: 'ytech:tin_sword_blade_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:tin_sword_blade_part'),
	  [
	    ' BA',
		' A ',
		'   '
	  ],
	  {
		A: '#c:plates/tin',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:tin_sword_blade_part');

	event.remove({output: 'ytech:tin_sword'})
	event.shapeless('ytech:tin_sword', [
		'#c:rods/wooden',
		'ytech:tin_sword_blade_part'
	]).id('ytech:tin_sword')

	event.remove({output: 'ytech:tin_hammer'})
	event.shapeless('ytech:tin_hammer', [
		'#c:rods/wooden',
		'#ytech:parts/hammer_heads/tin'
	]).id('ytech:tin_hammer')

	event.remove({output: 'ytech:tin_shovel'})
	event.shaped('ytech:tin_shovel', [
		'P',
		'S',
		'S'
	], {
		P: '#c:plates/tin',
		S: 'minecraft:stick'
	}).id('ytech:tin_shovel')

	event.remove({output: 'ytech:tin_hoe'})
	event.shaped('ytech:tin_hoe', [
		'PP',
		' S',
		' S'
	], {
		P: '#c:plates/tin',
		S: 'minecraft:stick'
	}).id('ytech:tin_hoe')

	event.remove({id: 'ytech:lead_pickaxe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:lead_pickaxe_head_part'),
	  [
	    ' AA',
		' BA',
		'   '
	  ],
	  {
		A: '#c:plates/lead',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:lead_pickaxe_head_part');

	event.remove({output: 'ytech:lead_pickaxe'})
	event.shapeless('ytech:lead_pickaxe', [
		'#c:rods/wooden',
		'ytech:lead_pickaxe_head_part'
	]).id('ytech:lead_pickaxe')

	event.remove({id: 'ytech:lead_axe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:lead_axe_head_part'),
	  [
	    'AA ',
		'AB ',
		'   '
	  ],
	  {
		A: '#c:plates/lead',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:lead_axe_head_part');

	event.remove({output: 'ytech:lead_axe'})
	event.shapeless('ytech:lead_axe', [
		'#c:rods/wooden',
		'ytech:lead_axe_head_part'
	]).id('ytech:lead_axe')

	event.remove({id: 'ytech:lead_sword_blade_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:lead_sword_blade_part'),
	  [
	    ' BA',
		' A ',
		'   '
	  ],
	  {
		A: '#c:plates/lead',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:lead_sword_blade_part');

	event.remove({output: 'ytech:lead_sword'})
	event.shapeless('ytech:lead_sword', [
		'#c:rods/wooden',
		'ytech:lead_sword_blade_part'
	]).id('ytech:lead_sword')

	event.remove({output: 'ytech:lead_hammer'})
	event.shapeless('ytech:lead_hammer', [
		'#c:rods/wooden',
		'#ytech:parts/hammer_heads/lead'
	]).id('ytech:lead_hammer')

	event.remove({output: 'ytech:lead_shovel'})
	event.shaped('ytech:lead_shovel', [
		'P',
		'S',
		'S'
	], {
		P: '#c:plates/lead',
		S: 'minecraft:stick'
	}).id('ytech:lead_shovel')

	event.remove({output: 'ytech:lead_hoe'})
	event.shaped('ytech:lead_hoe', [
		'PP',
		' S',
		' S'
	], {
		P: '#c:plates/lead',
		S: 'minecraft:stick'
	}).id('ytech:lead_hoe')

	event.remove({id: 'ytech:bronze_pickaxe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:bronze_pickaxe_head_part'),
	  [
	    ' AA',
		' BA',
		'   '
	  ],
	  {
		A: '#c:plates/bronze',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:bronze_pickaxe_head_part');

	event.remove({output: 'ytech:bronze_pickaxe'})
	event.shapeless('ytech:bronze_pickaxe', [
		'#c:rods/wooden',
		'ytech:bronze_pickaxe_head_part'
	]).id('ytech:bronze_pickaxe')

	event.remove({id: 'ytech:bronze_axe_head_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:bronze_axe_head_part'),
	  [
	    'AA ',
		'AB ',
		'   '
	  ],
	  {
		A: '#c:plates/bronze',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:bronze_axe_head_part');

	event.remove({output: 'ytech:bronze_axe'})
	event.shapeless('ytech:bronze_axe', [
		'#c:rods/wooden',
		'ytech:bronze_axe_head_part'
	]).id('ytech:bronze_axe')

	event.remove({id: 'ytech:bronze_sword_blade_part_from_mold'})
	event.recipes.kubejs.shaped(
	  Item.of('ytech:bronze_sword_blade_part'),
	  [
	    ' BA',
		' A ',
		'   '
	  ],
	  {
		A: '#c:plates/bronze',
		B: '#c:hammers'
	  }).damageIngredient('#c:hammers', 3).id('ytech:bronze_sword_blade_part');

	event.remove({output: 'ytech:bronze_sword'})
	event.shapeless('ytech:bronze_sword', [
		'#c:rods/wooden',
		'ytech:bronze_sword_blade_part'
	]).id('ytech:bronze_sword')

	event.remove({output: 'ytech:bronze_hammer'})
	event.shapeless('ytech:bronze_hammer', [
		'#c:rods/wooden',
		'#ytech:parts/hammer_heads/bronze'
	]).id('ytech:bronze_hammer')

	event.remove({output: 'ytech:bronze_shovel'})
	event.shaped('ytech:bronze_shovel', [
		'P',
		'S',
		'S'
	], {
		P: '#c:plates/bronze',
		S: 'minecraft:stick'
	}).id('ytech:bronze_shovel')

	event.remove({output: 'ytech:bronze_hoe'})
	event.shaped('ytech:bronze_hoe', [
		'PP',
		' S',
		' S'
	], {
		P: '#c:plates/bronze',
		S: 'minecraft:stick'
	}).id('ytech:bronze_hoe')

	event.remove({output: 'ytech:copper_hammer'})
	event.shapeless('ytech:copper_hammer', [
		'#c:rods/wooden',
		'#ytech:parts/hammer_heads/copper'
	]).id('ytech:copper_hammer')

	event.remove({output: 'ytech:golden_hammer'})
	event.shapeless('ytech:golden_hammer', [
		'#c:rods/wooden',
		'#ytech:parts/hammer_heads/gold'
	]).id('ytech:golden_hammer')

	event.remove({output: 'ytech:bronze_helmet'})
	event.shaped('ytech:bronze_helmet', [
		'C D',
		'AAA',
		'ABA'
	], {
		A: '#c:plates/bronze',
		B: '#c:bolts/bronze',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('ytech:bronze_helmet')

	event.remove({output: 'ytech:bronze_chestplate'})
	event.shaped('ytech:bronze_chestplate', [
		'BDB',
		'ACA',
		'AAA'
	], {
		A: '#c:plates/bronze',
		B: '#c:bolts/bronze',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('ytech:bronze_chestplate')

	event.remove({output: 'ytech:bronze_leggings'})
	event.shaped('ytech:bronze_leggings', [
		'AAA',
		'ACA',
		'BDB'
	], {
		A: '#c:plates/bronze',
		B: '#c:bolts/bronze',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('ytech:bronze_leggings')

	event.remove({output: 'ytech:bronze_boots'})
	event.shaped('ytech:bronze_boots', [
		'C D',
		'ABA',
		'A A'
	], {
		A: '#c:plates/bronze',
		B: '#c:bolts/bronze',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('ytech:bronze_boots')

})
