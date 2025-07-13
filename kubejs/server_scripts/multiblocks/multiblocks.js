MMREvents.machines((event) => {
 
 
 event.create('mmr:testing')
     .color('#FF2291FF')
     .name('Testing machineJS')
     .structure(
             MMRStructureBuilder.create()
                 .pattern(
                     [
                         ['rFr', 'fpf', 'rir'],
                         ['rmr', 'i i', 'rer'],
                         ['rFr', 'fpf', 'rir']
                     ]
                 )
                 .keys(
                     {
                         'r': 'modular_machinery_reborn:casing_reinforced',
                         'f': 'modular_machinery_reborn:casing_firebox',
                         'F': [
                            'modular_machinery_reborn:casing_firebox',
                            '#modular_machinery_reborn:parallelhatch',
                            'modular_machinery_reborn:height_meter',
                            'modular_machinery_reborn:biome_reader',
                            'modular_machinery_reborn:chunkloader',
                            'modular_machinery_reborn:dimensional_detector'
                         ],
                         'p': 'modular_machinery_reborn:casing_plain',
                         'e': ['#modular_machinery_reborn:energyinputhatch', 'modular_machinery_reborn:casing_firebox'],
                         'i': [
                             '#modular_machinery_reborn:inputbus',
                             '#modular_machinery_reborn:fluidoutputhatch',
                             '#modular_machinery_reborn:outputbus',
                             'modular_machinery_reborn:casing_firebox'
                         ]
                     }
                 )
         )
		 
		 
 event.create('mmr:smelter')
     .name('Smelter')
     .structure(
             MMRStructureBuilder.create()
                 .pattern(
                     [
                         ['aaa', 'bab', 'aba'],
                         [' m ', 'd c', ' e '],
                         [' a ', 'a a', ' a ']
                     ]
                 )
                 .keys(
                     {
                         'a': 'modular_machinery_reborn:casing_plain',
                         'b': 'modular_machinery_reborn:casing_firebox',
                         'c': 'modular_machinery_reborn:inputbus_small',
                         'd': 'modular_machinery_reborn:outputbus_small',
						 'e': 'modular_machinery_reborn:fluidinputhatch_normal'
                     }
                 )
         )
	

});

