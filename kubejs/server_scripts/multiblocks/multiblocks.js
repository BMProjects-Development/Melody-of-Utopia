MMREvents.machines((event) => {
		 
		 
 event.create('mmr:smelter')
     .name('Smelter')
     .structure(
             MMRStructureBuilder.create()
                 .pattern(
                     [
                         ['aba', 'bab', 'aba'],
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
		 
		 
 event.create('mmr:primitve_assembler')
     .name('Primitive Assembler')
     .structure(
             MMRStructureBuilder.create()
                 .pattern(
                     [
                         [' aba ', 'aabaa', 'bbbbb', 'aabaa', ' aba '],
                         ['     ', ' aaa ', ' aaa ', ' aea ', '     '],
                         ['     ', ' ama ', ' dac ', ' afa ', '     '],
                         ['     ', ' aaa ', ' aaa ', ' aaa ', '     '],
                         [' aba ', 'aabaa', 'bbbbb', 'aabaa', ' aba ']
                     ]
                 )
                 .keys(
                     {
                         'a': 'modular_machinery_reborn:casing_plain',
                         'b': 'modular_machinery_reborn:casing_firebox',
                         'c': 'modular_machinery_reborn:inputbus_normal',
                         'd': 'modular_machinery_reborn:outputbus_small',
						 'e': 'modular_machinery_reborn:experienceinputhatch_tiny',
						 'f': 'modular_machinery_reborn:energyinputhatch_small'
                     }
                 )
         )
		 
		 
 event.create('mmr:industrial_press')
     .name('Industrial Press')
     .structure(
             MMRStructureBuilder.create()
                 .pattern(
                     [
                         [' m ', 'dac', ' f '],
                         [' e ', '   ', ' e '],
                         [' e ', ' b ', ' e ']
                     ]
                 )
                 .keys(
                     {
                         'a': 'modular_machinery_reborn:casing_plain',
                         'b': 'modular_machinery_reborn:casing_reinforced',
                         'c': 'modular_machinery_reborn:inputbus_small',
                         'd': 'modular_machinery_reborn:outputbus_small',
						 'e': 'chipped:woven_iron_bars',
						 'f': 'modular_machinery_reborn:energyinputhatch_small'
                     }
                 )
         )
	

});

