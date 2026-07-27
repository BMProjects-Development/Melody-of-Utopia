ServerEvents.recipes(event => {
	
	
  const recipesToRemove = [
	'productivemetalworks:alloying/molten_steel',
	'ytech:crafting_table'
  ]
  
  recipesToRemove.forEach(id => {
    event.remove({id: id})
  })
  
  
})