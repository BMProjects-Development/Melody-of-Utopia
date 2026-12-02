PlayerEvents.loggedIn(event => {
	
	
    const player = event.player
    const data = player.persistentData

    if (data.getBoolean('mou_starter_items')) return

    const inventory = player.getInventory()

    const randomInt = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    const randomItem = items => {
        return items[randomInt(0, items.length - 1)]
    }

    const chance = percent => {
        return Math.random() * 100 < percent
    }

    inventory.clearContent()

    inventory.setItem(0, Item.of('ftbquests:book'))

    inventory.setItem(1, Item.of(
        'minecraft:bread', randomInt(2, 5)
    ))

    inventory.setItem(2, Item.of(randomItem([
        'supplementaries:candy',
        'minecraft:sweet_berries',
        'usefulslime:jello'
    ])))

    if (chance(40)) {
        inventory.setItem(3, Item.of('minecraft:torch', randomInt(1, 4)))
    }

    if (chance(5)) {
        inventory.setItem(8, Item.of('minecraft:golden_apple'))
    }

    data.putBoolean('mou_starter_items', true)
	
	
})