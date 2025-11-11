ServerEvents.recipes(event => {


//Smelter
	 event.recipes.modular_machinery_reborn.machine_recipe('mmr:smelter', 20)
         .width(150)
		 .height(100)
         .produceItem('oritech:steel_ingot', 8 + 18 + 18 + 18 + 10 + 22 + 8, 8)
         .requireItem('minecraft:iron_ingot', 8 + 18, 8)
         .requireItem('minecraft:coal', 8 + 18 + 18, 8)
		 .requireFluid('minecraft:lava', 8, 8)


});

