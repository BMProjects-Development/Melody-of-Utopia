ServerEvents.recipes(event => {


//Smelter
	 event.recipes.modular_machinery_reborn.machine_recipe('mmr:smelter', 20)
         .width(150)
		 .height(100)
         .produceItem('oritech:steel_ingot', 8 + 18 + 18 + 18 + 10 + 22 + 8, 8)
         .requireItem('minecraft:iron_ingot', 8 + 18, 8)
         .requireItem('minecraft:coal', 8 + 18 + 18, 8)
		 .requireFluid('minecraft:lava', 8, 8)
		 
		 
//Primitive Assembler
	 event.recipes.modular_machinery_reborn.machine_recipe('mmr:primitve_assembler', 40)
         .width(150)
		 .height(100)
         .produceItem('integrateddynamics:squeezer', 8 + 18 + 18 + 18 + 10 + 22 + 8, 8)
         .requireItem('minecraft:iron_block', 8 + 18, 8)
         .requireItem('2x #minecraft:planks', 8 + 18 + 18, 8)
         .requireItem('4x minecraft:stick', 8 + 18, 8 + 18)
         .requireItem('minecraft:iron_ingot', 8 + 18 + 18, 8 + 18)
		 .requireItem('eternal_starlight:starlit_diamond', 8 + 18, 8 + 18 + 18)
		 .requireEnergy(20, 8, 8)
		 .requireExperience(40)


});

