---
navigation:
  title: Мультиблочные механизмы
  icon: "modular_machinery_reborn:controller"
  parent: index.md
  position: 13
item_ids:
  - modular_machinery_reborn:controller
  - modular_machinery_reborn:modularium
---

# Мультиблочные механизмы

Мультиблочные механизмы собираются из корпусов, контроллера и портов. Для контроллера плавильни нужен <ItemLink id="modular_machinery_reborn:modularium" />. Сырьё для него добывается из [метеорита](meteorite.md).

***

## <Color id="green">Плавильня</Color>

В плавильне железо и уголь превращаются в сталь с помощью лавы. Железо и уголь кладутся во входной порт, лава подаётся через жидкостный вход, а сталь забирается из выходного порта.

<ItemGrid>
  <ItemIcon id="minecraft:iron_ingot" />
  <ItemIcon id="minecraft:coal" />
  <ItemIcon id="minecraft:lava_bucket" />
  <ItemIcon id="oritech:steel_ingot" />
</ItemGrid>

***

## <Color id="green">Структура плавильни</Color>

Понадобятся **9 обычных корпусов**, **4 корпуса топки**, малые входной и выходной порты для предметов, жидкостный вход и контроллер **Smelter**.

<GameScene zoom="3" interactive={true}>
  <Block id="modular_machinery_reborn:casing_plain" x="0" y="0" z="0" />
  <Block id="modular_machinery_reborn:casing_firebox" x="1" y="0" z="0" />
  <Block id="modular_machinery_reborn:casing_plain" x="2" y="0" z="0" />
  <Block id="modular_machinery_reborn:casing_firebox" x="0" y="0" z="1" />
  <Block id="modular_machinery_reborn:casing_plain" x="1" y="0" z="1" />
  <Block id="modular_machinery_reborn:casing_firebox" x="2" y="0" z="1" />
  <Block id="modular_machinery_reborn:casing_plain" x="0" y="0" z="2" />
  <Block id="modular_machinery_reborn:casing_firebox" x="1" y="0" z="2" />
  <Block id="modular_machinery_reborn:casing_plain" x="2" y="0" z="2" />
  <Block id="modular_machinery_reborn:controller" x="1" y="1" z="0" />
  <Block id="modular_machinery_reborn:outputbus_small" x="0" y="1" z="1" />
  <Block id="modular_machinery_reborn:inputbus_small" x="2" y="1" z="1" />
  <Block id="modular_machinery_reborn:fluidinputhatch_normal" x="1" y="1" z="2" />
  <Block id="modular_machinery_reborn:casing_plain" x="1" y="2" z="0" />
  <Block id="modular_machinery_reborn:casing_plain" x="0" y="2" z="1" />
  <Block id="modular_machinery_reborn:casing_plain" x="2" y="2" z="1" />
  <Block id="modular_machinery_reborn:casing_plain" x="1" y="2" z="2" />
</GameScene>
