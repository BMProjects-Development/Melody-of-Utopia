ItemEvents.modification(event => {
	
    const DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
    const Tool = Java.loadClass('net.minecraft.world.item.component.Tool')
    const Rule = Java.loadClass('net.minecraft.world.item.component.Tool$Rule')
    const BlockTags = Java.loadClass('net.minecraft.tags.BlockTags')
    const ArrayList = Java.loadClass('java.util.ArrayList')

    const toolTypes = [
        ['pickaxe', BlockTags.MINEABLE_WITH_PICKAXE],
        ['axe', BlockTags.MINEABLE_WITH_AXE],
        ['shovel', BlockTags.MINEABLE_WITH_SHOVEL],
        ['hoe', BlockTags.MINEABLE_WITH_HOE],
        ['sword', null]
    ]
    const additionalYtechToolTypes = ['hammer', 'saw', 'file', 'knife', 'shears', 'spear', 'mortar_and_pestle']

    // Material, durability, mining speed, total pickaxe damage
    // null = keep original mining speed

    const materials = [
        // Minecraft
        ['minecraft:wooden',       25,   null, 3],
        ['minecraft:stone',        80,   null, 4],
        ['minecraft:iron',         280,  6,    5],
        ['minecraft:golden',       32,   10,   3],
        ['minecraft:diamond',      800,  8,    6],
        ['minecraft:netherite',    1100, 9,    7],

        // Everything is Copper
        ['everythingcopper:copper', 140, 4, 4],

        // YTech
        ['ytech:tin',              160,   4.5,  3],
        ['ytech:lead',             210,   4,    5],
        ['ytech:bronze',           280,   5.5,  4.5],

        // Roots
        ['roots:living',           220,  5.5,  4.5],

        // Applied Energistics 2
        ['ae2:nether_quartz',      200,  6.5,  4.5],

        // Cataclysm
        ['cataclysm:black_steel',  450,  7,    5.5],

        // Alex's Mobs
        ['alexsmobs:ghostly',      400,  7.5,  5],

        // Eternal Starlight
        ['eternal_starlight:amaramber',           180,  5.5, 4],
        ['eternal_starlight:malarite',            300,  6.5, 5],
        ['eternal_starlight:thermal_springstone', 280,  7,   5],
        ['eternal_starlight:deepsilver',          400,  8,   5],
        ['eternal_starlight:starfire',            550,  8.5, 5.5],
        ['eternal_starlight:flowglaze',           450,  8,   5],
        ['eternal_starlight:starlit_diamond',     1000, 9,   6.5],
        ['eternal_starlight:unrealium',           850,  11,  7],
        ['eternal_starlight:gravity',            1200,  10,  4]
    ]

    function setMiningSpeed(item, tag, speed) {
        const tool = item.getComponentMap().get(DataComponents.TOOL)

        if (tool == null) return false

        const rules = new ArrayList()
        const originalRules = tool.rules()
        let changed = false

        for (let i = 0; i < originalRules.size(); i++) {
            const rule = originalRules.get(i)
            const key = rule.blocks().unwrapKey()

            if (
                key.isPresent() &&
                key.get().equals(tag) &&
                rule.speed().isPresent()
            ) {
                const newRule = Rule.overrideSpeed(tag, speed)

                rules.add(new Rule(
                    rule.blocks(),
                    newRule.speed(),
                    rule.correctForDrops()
                ))

                changed = true
            } else {
                rules.add(rule)
            }
        }

        if (changed) {
            item.setTool(new Tool(
                rules,
                tool.defaultMiningSpeed(),
                tool.damagePerBlock()
            ))
        }

        return changed
    }

    materials.forEach(material => {
        const prefix = material[0]
        const durability = material[1]
        const miningSpeed = material[2]
        const targetDamage = material[3]

        const pickaxeId = prefix + '_pickaxe'
        let damageDelta = 0

        if (!Item.exists(pickaxeId)) return

        event.modify(pickaxeId, item => {
            damageDelta = targetDamage - 1 - item.getBaseAttackDamage()
        })

        toolTypes.forEach(type => {
            const id = prefix + '_' + type[0]
            const tag = type[1]

            if (!Item.exists(id)) return

            try {
                event.modify(id, item => {
                    item.setMaxDamage(durability)

                    item.setBaseAttackDamage(
                        item.getBaseAttackDamage() + damageDelta
                    )

                    if (tag != null && miningSpeed != null) {
                        if (!setMiningSpeed(item, tag, miningSpeed)) {
                            console.warn(
                                '[Tool Balance] Mining rule not found: ' + id
                            )
                        }
                    }
                })
            } catch (error) {
                console.error(
                    '[Tool Balance] ' + id + ': ' + error
                )
            }
        })

        if (prefix.startsWith('ytech:')) {
            event.modify(pickaxeId, item => {
                item.setTier(tier => {
                    tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_iron_tool')
                    tier.setUses(durability)
                })
            })

            additionalYtechToolTypes.forEach(type => {
                const id = prefix + '_' + type
                if (!Item.exists(id)) return

                event.modify(id, item => {
                    item.setMaxDamage(durability)
                })
            })
        }
    })
	
})
