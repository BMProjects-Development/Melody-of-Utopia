ServerEvents.recipes(event => {

	
	event.remove({output: 'roots:wooden_knife'})
	event.shapeless('roots:wooden_knife', [
		'#c:rods/wooden',
		'roots:wildroot',
		'roots:wildroot'
	])
	
	
})