ServerEvents.recipes(event => {
     
//Testing 
	 event.recipes.modular_machinery_reborn.machine_recipe('mmr:testing', 5)
         .width(150)
         .height(100)
         .produceItem('4x modular_machinery_reborn:modularium', 8 + 18 + 18 + 18 + 10 + 22 + 8, 8)
         .requireItem('minecraft:iron_ingot', 8 + 18, 8)
         .requireItem('minecraft:gold_ingot', 8 + 18 + 18, 8)
         .requireItem('minecraft:redstone', 8 + 18, 8 + 18)
         .requireItem('minecraft:glowstone_dust', 8 + 18 + 18, 8 + 18)
         .requireEnergy(20, 8, 8)


//Smelter
	 event.recipes.modular_machinery_reborn.machine_recipe('mmr:smelter', 20)
         .width(150)
		 .height(100)
         .produceItem('minecraft:copper_ingot', 8 + 18 + 18 + 18 + 10 + 22 + 8, 8)
         .requireItem('minecraft:raw_copper', 8 + 18, 8)
         .requireItem('malum:coal_fragment', 8 + 18 + 18, 8)
		 .requireFluid('minecraft:lava', 8, 8)


});

