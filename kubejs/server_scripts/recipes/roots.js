ServerEvents.recipes(event => {
	
	
	event.remove({output: 'roots:pestle'})
    event.shaped('roots:pestle', [
        '  A',
        ' A ',
		'A  '
    ], {
        A: '#c:stones'
    })
	
	
})