---
navigation:
  title: Primitive Smelter
  icon: "ytech:primitive_smelter"
  parent: index.md
  position: 4
item_ids:
  - ytech:primitive_smelter
  - ytech:brick_chimney
  - ytech:ingot_sand_mold
  - ytech:sword_blade_sand_mold
  - ytech:pickaxe_head_sand_mold
  - ytech:axe_head_sand_mold
  - ytech:hammer_head_sand_mold
  - ytech:ingot_clay_mold
  - ytech:sword_blade_clay_mold
  - ytech:pickaxe_head_clay_mold
  - ytech:axe_head_clay_mold
  - ytech:hammer_head_clay_mold
---

# Primitive Smelter

This page covers the <ItemLink id="ytech:primitive_smelter" /> from [YTech](index.md).

***

Use the Primitive Smelter for early-game smelting recipes.

<BlockImage id="ytech:primitive_smelter" scale="5" />

***

## <Color id="green">Brick Chimney</Color>

The Primitive Smelter starts with a maximum temperature of 900°C. You can raise it by adding chimneys.

Each <ItemLink id="ytech:brick_chimney" /> stacked on top raises the maximum temperature by 50°C. You can use up to four chimneys.

<BlockImage id="ytech:brick_chimney" scale="5" />

***

<Column alignItems="center" fullWidth={true}>
## <Color id="green">Primitive Smelter Structure</Color>

<GameScene zoom="3" interactive={true}>
    <ImportStructure src="assets/nbt/primitive_smelter.nbt" />
</GameScene>
</Column>

***

## <Color id="green">Casting Molds</Color>

Some Primitive Smelter recipes require a mold. Put it in the bottom slot.

There are two types of molds.

1. **Sand Molds**

<ItemGrid>
  <ItemIcon id="ytech:ingot_sand_mold" />
  <ItemIcon id="ytech:sword_blade_sand_mold" />
  <ItemIcon id="ytech:pickaxe_head_sand_mold" />
  <ItemIcon id="ytech:axe_head_sand_mold" />
  <ItemIcon id="ytech:hammer_head_sand_mold" />
</ItemGrid>

2. **Clay Molds**

<ItemGrid>
  <ItemIcon id="ytech:ingot_clay_mold" />
  <ItemIcon id="ytech:sword_blade_clay_mold" />
  <ItemIcon id="ytech:pickaxe_head_clay_mold" />
  <ItemIcon id="ytech:axe_head_clay_mold" />
  <ItemIcon id="ytech:hammer_head_clay_mold" />
</ItemGrid>

*The Ingot Sand Mold is the only one of these molds enabled in this modpack. You'll unlock casting molds from <Color id="gold">**Productive Metalworks**</Color> as you progress.*