---
navigation:
  title: Multiblock Machines
  icon: "modular_machinery_reborn:controller"
  parent: index.md
  position: 13
item_ids:
  - modular_machinery_reborn:controller
  - modular_machinery_reborn:modularium
---

# Multiblock Machines

Multiblock machines are built from casings, a controller, and ports. The Smelter Controller requires <ItemLink id="modular_machinery_reborn:modularium" />. Its raw material comes from a [meteorite](meteorite.md).

***

## <Color id="green">Smelter</Color>

The Smelter uses lava to turn iron and coal into steel. Put the iron and coal into the Item Input Bus, feed lava into the Fluid Input Hatch, and collect the steel from the Item Output Bus.

<ItemGrid>
  <ItemIcon id="minecraft:iron_ingot" />
  <ItemIcon id="minecraft:coal" />
  <ItemIcon id="minecraft:lava_bucket" />
  <ItemIcon id="oritech:steel_ingot" />
</ItemGrid>

***

## <Color id="green">Smelter Structure</Color>

You need **9 Machine Casings**, **4 Firebox Casings**, a Small Item Input Bus, a Small Item Output Bus, a Fluid Input Hatch, and a **Smelter Controller**.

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
