ServerEvents.recipes(event => {
	
	
  const recipesToRemove = [
	'productivemetalworks:alloying/molten_steel',
	'ytech:crafting_table',
	'undergarden:stonecutter_from_shiverstone',
	'undergarden:stonecutter_from_depthrock',
	'undergarden:stonecutter_from_tremblecrust'
  ]
  
  recipesToRemove.forEach(id => {
    event.remove({id: id})
  })
  
  
})