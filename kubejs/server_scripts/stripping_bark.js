const CUSTOM_STRIPPING_TAGS = [
  // теги кастомных инструментов пихать сюда
]

const CUSTOM_STRIPPING_ITEMS = [
  'ytech:sharp_flint'
]

BlockEvents.rightClicked(event => {
  if (event.level.isClientSide()) return
  if (event.hand != 'MAIN_HAND') return

  const { block, player, item, server } = event
  const id = block.id

  if ((!id.endsWith('_log') && !id.endsWith('_wood') && !id.endsWith('_stem') && !id.endsWith('_hyphae')) || id.includes('stripped_')) return

  const strippedId = id == 'vinery:apple_log' && item.id == 'ytech:sharp_flint'
    ? 'minecraft:stripped_oak_log'
    : id.replace(':', ':stripped_')
  if (!Block.getBlock(strippedId)) return

  const isAxe = item.hasTag('minecraft:axes')
  const isCustomTool = CUSTOM_STRIPPING_ITEMS.includes(item.id) || CUSTOM_STRIPPING_TAGS.some(tag => item.hasTag(tag))

  if (!isAxe && !isCustomTool) return

  const dropChance = isAxe ? 1.0 : 0.8
  if (Math.random() < dropChance) {
    block.popItem('mou_tweaks:bark')
  }
  
  if (isAxe) return

  const axis = block.properties.axis || 'y'
  block.set(strippedId, { axis: axis })

  server.runCommandSilent(`playsound minecraft:item.axe.strip block @a ${block.x} ${block.y} ${block.z} 1 1`)

  if (!player.creative && item.maxDamage > 0) {
    item.damageValue = item.damageValue + 1
    if (item.damageValue >= item.maxDamage) {
      item.count = 0
      server.runCommandSilent(`playsound minecraft:entity.item.break player @a ${player.x} ${player.y} ${player.z} 1 1`)
    }
  }
})
