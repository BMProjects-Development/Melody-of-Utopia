ServerEvents.recipes(event => {

	
	event.remove({output: 'coolworktables:primitive_hammer'})
    event.shaped('coolworktables:primitive_hammer', [
        'AA',
        'BA'
    ], {
        A: '#c:cobblestones',
        B: '#c:rods/wooden'
    })	
	
	
})