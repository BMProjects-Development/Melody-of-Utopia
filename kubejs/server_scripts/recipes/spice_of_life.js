ServerEvents.recipes(event => {
	
	
	event.remove({output: 'solcarrot:food_book'})
    event.shaped('solcarrot:food_book', [
        'FBG',
        'EAC',
		'JDH'
    ], {
        A: 'minecraft:writable_book',
		B: 'minecraft:carrot',
		C: 'minecraft:apple',
		D: 'minecraft:potato',
		E: 'minecraft:beetroot',
		F: 'farm_and_charm:tomato',
		G: 'farm_and_charm:strawberry',
		H: 'farm_and_charm:onion',
		J: 'farm_and_charm:corn'
    })
	
	
})