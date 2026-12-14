StartupEvents.modifyCreativeTab('mou_tweaks:mou_items_tab', event => {
    event.add('kubejs:wip_sign_mou')
})

StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    event.remove('kubejs:wip_sign_mou')
})