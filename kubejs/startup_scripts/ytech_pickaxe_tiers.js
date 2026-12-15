ItemEvents.modification(event => {
    const pickaxes = [
        'ytech:bronze_pickaxe',
        'ytech:tin_pickaxe',
        'ytech:lead_pickaxe'
    ];

    pickaxes.forEach(id => {
        event.modify(id, item => {
            item.setTier(tier => {
                tier.setIncorrectBlocksForDropsTag(
                    'minecraft:incorrect_for_iron_tool'
                );
            });
        });
    });
});