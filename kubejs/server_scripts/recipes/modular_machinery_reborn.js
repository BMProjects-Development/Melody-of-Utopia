ServerEvents.recipes(event => {

	
	event.shaped(
	  Item.of('modular_machinery_reborn:controller[modular_machinery_reborn:machine="mmr:smelter"]'), 
	  [
	    'DCD',
		'CAC',
		'BBB'
	  ], 
	  {
		A: 'minecraft:blast_furnace',
		B: 'modular_machinery_reborn:modularium',
		C: '#c:ingots/nickel',
		D: 'eternal_starlight:thermal_springstone_ingot'
	  }
	)
	
	
	event.shaped(
	  Item.of('modular_machinery_reborn:fluidinputhatch_normal'), 
	  [
	    'EDE',
		'BAB',
		'CBC'
	  ], 
	  {
		A: 'modular_machinery_reborn:fluidinputhatch_small',
		B: 'modular_machinery_reborn:modularium',
		C: 'minecraft:bucket',
		D: 'minecraft:hopper',
		E: 'eternal_starlight:malarite'
	  }
	)

	
})