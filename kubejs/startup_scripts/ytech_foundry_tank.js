(function () {
  const FoundryTank = Java.loadClass('cy.jdkdigital.productivemetalworks.common.block.entity.FoundryTankBlockEntity')
  const FluidUtil = Java.loadClass('net.neoforged.neoforge.fluids.FluidUtil')
  const Fluids = Java.loadClass('net.minecraft.world.level.material.Fluids')
  const ItemUtils = Java.loadClass('net.minecraft.world.item.ItemUtils')
  const InteractionResult = Java.loadClass('net.minecraft.world.InteractionResult')
  const Priority = Java.loadClass('net.neoforged.bus.api.EventPriority')
  const TriState = Java.loadClass('net.neoforged.neoforge.common.util.TriState')

  NativeEvents.onEvent(Priority.LOWEST, 'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock', event => {
    const bucket = event.getItemStack()
    const fillBucket = bucket.id == 'ytech:clay_bucket'
    if (!fillBucket && bucket.id != 'ytech:lava_clay_bucket') return

    const level = event.getLevel()
    const pos = event.getPos()
    if (!(level.getBlockEntity(pos) instanceof FoundryTank)) return

    const player = event.getEntity()
    if (player.isSpectator() || event.getUseBlock() == TriState.FALSE || event.getUseItem() == TriState.FALSE) return

    // Перехватываем ПКМ с обеих сторон, чтобы лава не вылилась рядом с полным баком.
    event.setCancellationResult(InteractionResult.SUCCESS)
    event.setCanceled(true)
    if (level.isClientSide() || player.getCooldowns().isOnCooldown(bucket.getItem())) return

    // Ванильное ведро нужно только для переноса полных 1000 мБ через FluidUtil.
    const container = Item.of(fillBucket ? 'minecraft:bucket' : 'minecraft:lava_bucket')
    // Порядок обхода колонны как в Productive Metalworks — от выбранного бака вниз, затем вверх.
    for (let step of [-1, 1]) {
      for (let i = step < 0 ? 0 : 1; i < 50; i++) {
        let tank = level.getBlockEntity(pos.above(step * i))
        if (!(tank instanceof FoundryTank)) break
        let handler = tank.getFluidHandler()
        if (fillBucket) {
          // Rhino не может однозначно выбрать перегрузку FluidStack.is(Fluids.LAVA).
          let contents = handler.getFluid()
          if (contents.getAmount() < 1000 || contents.getFluid() != Fluids.LAVA) continue
          if (!FluidUtil.tryFillContainer(container, handler, 1000, player, true).isSuccess()) continue

          // Как в YTech, одно ведро заменяется в руке, а из стопки расходуется только одно.
          const filled = ItemUtils.createFilledResult(bucket, player, Item.of('ytech:lava_clay_bucket'))
          player.setItemInHand(event.getHand(), filled)
        } else {
          if (!FluidUtil.tryEmptyContainer(container, handler, 1000, player, true).isSuccess()) continue
          // После выливания лавы глиняное ведро разрушается, кроме творческого режима.
          bucket.consume(1, player)
        }
        tank.setChanged()
        return
      }
    }
  })
})()
