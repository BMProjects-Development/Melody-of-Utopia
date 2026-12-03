ItemEvents.modification(event => {
	
    const Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
    const AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
    const Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
    const ItemAttributeModifiers = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')
    const EquipmentSlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    const parts = [
        ['helmet', EquipmentSlotGroup.HEAD],
        ['chestplate', EquipmentSlotGroup.CHEST],
        ['leggings', EquipmentSlotGroup.LEGS],
        ['boots', EquipmentSlotGroup.FEET]
    ]

	// Armor, durability, toughness, knockback resistance
	const materials = [
		['minecraft:leather', [
			[1, 44, 0, 0],
			[1, 64, 0, 0],
			[1, 60, 0, 0],
			[1, 52, 0, 0]
		]],

		['minecraft:chainmail', [
			[1, 88, 0, 0],
			[3, 128, 0, 0],
			[2, 120, 0, 0],
			[1, 104, 0, 0]
		]],

		['everythingcopper:copper', [
			[2, 99, 0, 0],
			[3, 144, 0, 0],
			[3, 135, 0, 0],
			[1, 117, 0, 0]
		]],

		['ytech:bronze', [
			[2, 132, 0, 0.025],
			[4, 192, 0, 0.025],
			[3, 180, 0, 0.025],
			[2, 156, 0, 0.025]
		]],

		['minecraft:iron', [
			[2, 165, 0, 0],
			[5, 240, 0, 0],
			[4, 225, 0, 0],
			[2, 195, 0, 0]
		]],

		['minecraft:golden', [
			[1, 55, 0, 0],
			[3, 80, 0, 0],
			[3, 75, 0, 0],
			[1, 65, 0, 0]
		]],

		['minecraft:diamond', [
			[3, 275, 1, 0],
			[6, 400, 1, 0],
			[5, 375, 1, 0],
			[2, 325, 1, 0]
		]],

		['minecraft:netherite', [
			[3, 330, 2, 0.05],
			[7, 480, 2, 0.05],
			[5, 450, 2, 0.05],
			[3, 390, 2, 0.05]
		]],

		['usefulslime:slime', [
			[1, 77, 0, 0],
			[2, 112, 0, 0],
			[2, 105, 0, 0],
			[1, 91, 0, 0]
		]],
		
		// Eternal Starlight
		['eternal_starlight:amaramber', [
			[1, 110, 0, 0],
			[3, 160, 0, 0],
			null,
			null
		]],

		['eternal_starlight:thermal_springstone', [
			[2, 121, 0.25, 0],
			[4, 176, 0.25, 0],
			[3, 165, 0.25, 0],
			[2, 143, 0.25, 0]
		]],

		['eternal_starlight:glacite', [
			[2, 121, 0.25, 0],
			[4, 176, 0.25, 0],
			[3, 165, 0.25, 0],
			[2, 143, 0.25, 0]
		]],

		['eternal_starlight:deepsilver', [
			[2, 220, 0.5, 0.05],
			[5, 320, 0.5, 0.05],
			[3, 300, 0.5, 0.05],
			[2, 260, 0.5, 0.05]
		]],

		['eternal_starlight:unrealium', [
			[3, 330, 0.5, 0],
			[6, 480, 0.5, 0],
			[5, 450, 0.5, 0],
			[2, 390, 0.5, 0]
		]]
	]

    materials.forEach(material => {
        parts.forEach((part, index) => {
			const stats = material[1][index]

			if (stats == null) return

			let id = material[0] + '_' + part[0]
			const slot = part[1]

			if (
				material[0] === 'eternal_starlight:amaramber' &&
				part[0] === 'helmet'
			) {
				id = 'eternal_starlight:amaramber_mask'
			}

            if (!Item.exists(id)) {
                console.warn('[Armor Balance] Missing item: ' + id)
                return
            }

            event.modify(id, item => {
                item.setMaxDamage(stats[1])

                const builder = ItemAttributeModifiers.builder()
                const existing = item.getAttributeModifiers().modifiers()

                for (let i = 0; i < existing.size(); i++) {
                    const entry = existing.get(i)
                    const attribute = entry.attribute()

                    if (
                        attribute.equals(Attributes.ARMOR) ||
                        attribute.equals(Attributes.ARMOR_TOUGHNESS) ||
                        attribute.equals(Attributes.KNOCKBACK_RESISTANCE)
                    ) {
                        continue
                    }

                    builder.add(
                        attribute,
                        entry.modifier(),
                        entry.slot()
                    )
                }

                const modifierId = ResourceLocation.fromNamespaceAndPath(
                    'mou', 'armor.' + part[0]
                )

                const addAttribute = (attribute, amount) => {
                    if (amount === 0) return

                    builder.add(
                        attribute,
                        new AttributeModifier(
                            modifierId,
                            amount,
                            Operation.ADD_VALUE
                        ),
                        slot
                    )
                }

                addAttribute(Attributes.ARMOR, stats[0])
                addAttribute(Attributes.ARMOR_TOUGHNESS, stats[2])
                addAttribute(Attributes.KNOCKBACK_RESISTANCE, stats[3])

                item.setAttributeModifiersWithTooltip(
                    builder.build().modifiers()
                )
            })
        })
    })
	
})