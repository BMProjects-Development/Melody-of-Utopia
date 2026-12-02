const GRASS_BLOCKS = [
  'minecraft:tall_grass'
]

BlockEvents.broken(GRASS_BLOCKS, event => {
  if (event.level.isClientSide()) return
  if (event.player.creative) return

  if (event.player.mainHandItem.id != 'ytech:sharp_flint') return

  if (Math.random() < 0.5) {
    event.block.popItem('ytech:grass_fibers')
  }
})