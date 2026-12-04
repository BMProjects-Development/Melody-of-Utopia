ServerEvents.recipes(event => {
  event.remove([
    { type: 'gateways:gate_recipe' },
    { output: 'gateways:gate_pearl' }
  ])
})
