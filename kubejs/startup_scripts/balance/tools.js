ItemEvents.modification(event => {
	
    const toolTypes = [
        'pickaxe',
        'axe',
        'shovel',
        'hoe',
        'sword'
    ]

    // Material, durability, mining speed, attack damage bonus
    const materials = [
        ['minecraft:wooden',        25,   2,   0],
        ['minecraft:stone',         80,   3.5, 1]
    ]

    materials.forEach(material => {
        toolTypes.forEach(type => {
            const id = material[0] + '_' + type

            if (!Item.exists(id)) return

            event.modify(id, item => {
                item.setTier(tier => {
                    tier.setUses(material[1])
                    tier.setSpeed(material[2])
                    tier.setAttackDamageBonus(material[3])
                })
            })
        })
    })
	
})