ServerEvents.tags('block', event => {
    event.remove('minecraft:needs_stone_tool', 'ytech:primitive_smelter');
    event.remove('minecraft:needs_stone_tool', 'ytech:primitive_alloy_smelter');
    event.remove('minecraft:needs_stone_tool', 'ytech:brick_chimney');
    event.remove('minecraft:needs_stone_tool', 'ytech:reinforced_brick_chimney');
});
