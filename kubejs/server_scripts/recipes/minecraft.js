ServerEvents.recipes(event => {
	
	
    event.shaped('minecraft:wooden_pickaxe', [
        'BB',
        'AB'
    ], {
        A: '#c:rods/wooden',
        B: 'mou_tweaks:bark'
    })
	
	
    event.shaped('minecraft:wooden_axe', [
        'BB',
        'BA'
    ], {
        A: '#c:rods/wooden',
        B: 'mou_tweaks:bark'
    })
	
	
	event.remove({output: 'minecraft:stone_pickaxe'})
	event.shapeless('minecraft:stone_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:stone_axe'})
	event.shapeless('minecraft:stone_axe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_axe_head'
	])
	
	event.remove({output: 'minecraft:stone_sword'})
	event.shapeless('minecraft:stone_sword', [
		'#c:rods/wooden',
		'mou_tweaks:stone_sword_head'
	])
	
	event.remove({output: 'minecraft:stone_shovel'})
	event.shapeless('minecraft:stone_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:stone_shovel_head'
	])
	
	event.remove({output: 'minecraft:stone_hoe'})
	event.shapeless('minecraft:stone_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:stone_hoe_head'
	])
	
	event.remove({output: 'minecraft:iron_pickaxe'})
	event.shapeless('minecraft:iron_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:iron_axe'})
	event.shapeless('minecraft:iron_axe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_axe_head'
	])
	
	event.remove({output: 'minecraft:iron_sword'})
	event.shapeless('minecraft:iron_sword', [
		'#c:rods/wooden',
		'mou_tweaks:iron_sword_head'
	])
	
	event.remove({output: 'minecraft:iron_shovel'})
	event.shapeless('minecraft:iron_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:iron_shovel_head'
	])
	
	event.remove({output: 'minecraft:iron_hoe'})
	event.shapeless('minecraft:iron_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:iron_hoe_head'
	])
	
	event.remove({output: 'minecraft:golden_pickaxe'})
	event.shapeless('minecraft:golden_pickaxe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_pickaxe_head'
	])
	
	event.remove({output: 'minecraft:golden_axe'})
	event.shapeless('minecraft:golden_axe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_axe_head'
	])
	
	event.remove({output: 'minecraft:golden_sword'})
	event.shapeless('minecraft:golden_sword', [
		'#c:rods/wooden',
		'mou_tweaks:golden_sword_head'
	])
	
	event.remove({output: 'minecraft:golden_shovel'})
	event.shapeless('minecraft:golden_shovel', [
		'#c:rods/wooden',
		'mou_tweaks:golden_shovel_head'
	])
	
	event.remove({output: 'minecraft:golden_hoe'})
	event.shapeless('minecraft:golden_hoe', [
		'#c:rods/wooden',
		'mou_tweaks:golden_hoe_head'
	])
	
	
	event.shapeless('minecraft:flint', [
		'#c:gravels',
		'#c:gravels',
		'#c:gravels'
	])
	
	
	event.remove({output: 'minecraft:iron_helmet'})
	event.shaped('minecraft:iron_helmet', [
		'C D',
		'AAA',
		'ABA'
	], {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:iron_helmet')

	event.remove({output: 'minecraft:iron_chestplate'})
	event.shaped('minecraft:iron_chestplate', [
		'BDB',
		'ACA',
		'AAA'
	], {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:iron_chestplate')

	event.remove({output: 'minecraft:iron_leggings'})
	event.shaped('minecraft:iron_leggings', [
		'AAA',
		'ACA',
		'BDB'
	], {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:iron_leggings')

	event.remove({output: 'minecraft:iron_boots'})
	event.shaped('minecraft:iron_boots', [
		'C D',
		'ABA',
		'A A'
	], {
		A: '#c:plates/iron',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:iron_boots')

	event.remove({output: 'minecraft:golden_helmet'})
	event.shaped('minecraft:golden_helmet', [
		'C D',
		'AAA',
		'ABA'
	], {
		A: '#c:plates/gold',
		B: '#c:bolts/gold',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:golden_helmet')

	event.remove({output: 'minecraft:golden_chestplate'})
	event.shaped('minecraft:golden_chestplate', [
		'BDB',
		'ACA',
		'AAA'
	], {
		A: '#c:plates/gold',
		B: '#c:bolts/gold',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:golden_chestplate')

	event.remove({output: 'minecraft:golden_leggings'})
	event.shaped('minecraft:golden_leggings', [
		'AAA',
		'ACA',
		'BDB'
	], {
		A: '#c:plates/gold',
		B: '#c:bolts/gold',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:golden_leggings')

	event.remove({output: 'minecraft:golden_boots'})
	event.shaped('minecraft:golden_boots', [
		'C D',
		'ABA',
		'A A'
	], {
		A: '#c:plates/gold',
		B: '#c:bolts/gold',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:golden_boots')

	event.remove({output: 'minecraft:diamond_helmet'})
	event.shaped('minecraft:diamond_helmet', [
		'C D',
		'AAA',
		'ABA'
	], {
		A: 'minecraft:diamond',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:diamond_helmet')

	event.remove({output: 'minecraft:diamond_chestplate'})
	event.shaped('minecraft:diamond_chestplate', [
		'BDB',
		'ACA',
		'AAA'
	], {
		A: 'minecraft:diamond',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:diamond_chestplate')

	event.remove({output: 'minecraft:diamond_leggings'})
	event.shaped('minecraft:diamond_leggings', [
		'AAA',
		'ACA',
		'BDB'
	], {
		A: 'minecraft:diamond',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:diamond_leggings')

	event.remove({output: 'minecraft:diamond_boots'})
	event.shaped('minecraft:diamond_boots', [
		'C D',
		'ABA',
		'A A'
	], {
		A: 'minecraft:diamond',
		B: '#c:bolts/iron',
		C: '#c:hammers',
		D: '#c:files'
	}).damageIngredient('#c:hammers').damageIngredient('#c:files').id('minecraft:diamond_boots')

	event.remove({output: 'minecraft:leather_helmet'})
	event.shaped('minecraft:leather_helmet', [
		'C D',
		'AAA',
		'ABA'
	], {
		A: 'minecraft:leather',
		B: '#ytech:leather_strips',
		C: '#ytech:bone_needles',
		D: '#ytech:sharp_flints'
	}).damageIngredient('#ytech:bone_needles').damageIngredient('#ytech:sharp_flints').id('minecraft:leather_helmet')

	event.remove({output: 'minecraft:leather_chestplate'})
	event.shaped('minecraft:leather_chestplate', [
		'BDB',
		'ACA',
		'AAA'
	], {
		A: 'minecraft:leather',
		B: '#ytech:leather_strips',
		C: '#ytech:bone_needles',
		D: '#ytech:sharp_flints'
	}).damageIngredient('#ytech:bone_needles').damageIngredient('#ytech:sharp_flints').id('minecraft:leather_chestplate')

	event.remove({output: 'minecraft:leather_leggings'})
	event.shaped('minecraft:leather_leggings', [
		'AAA',
		'ACA',
		'BDB'
	], {
		A: 'minecraft:leather',
		B: '#ytech:leather_strips',
		C: '#ytech:bone_needles',
		D: '#ytech:sharp_flints'
	}).damageIngredient('#ytech:bone_needles').damageIngredient('#ytech:sharp_flints').id('minecraft:leather_leggings')

	event.remove({output: 'minecraft:leather_boots'})
	event.shaped('minecraft:leather_boots', [
		'C D',
		'ABA',
		'A A'
	], {
		A: 'minecraft:leather',
		B: '#ytech:leather_strips',
		C: '#ytech:bone_needles',
		D: '#ytech:sharp_flints'
	}).damageIngredient('#ytech:bone_needles').damageIngredient('#ytech:sharp_flints').id('minecraft:leather_boots')

})
