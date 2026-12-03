ServerEvents.recipes(event => {

	
	event.remove({output: 'coolworktables:primitive_hammer'})
    event.shaped('coolworktables:primitive_hammer', [
        'AC',
        'BA'
    ], {
        A: '#c:cobblestones',
        B: '#c:rods/wooden',
		C: 'ytech:leather_strips'
    })	
	
	
})