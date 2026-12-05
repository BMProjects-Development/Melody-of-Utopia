---
navigation:
  title: Primitive Alloy Smelter
  icon: "ytech:primitive_alloy_smelter"
  parent: index.md
  position: 6
item_ids:
  - ytech:primitive_alloy_smelter
  - ytech:reinforced_brick_chimney
  - ytech:bronze_ingot
  - ytech:iron_bloom
---

# Primitive Alloy Smelter

This page covers the <ItemLink id="ytech:primitive_alloy_smelter" /> from [YTech](index.md).

***

Use the Primitive Alloy Smelter to produce Bronze Ingots and Iron Blooms.

<BlockImage id="ytech:primitive_alloy_smelter" scale="5" />

***

## <Color id="green">Reinforced Brick Chimney</Color>

The Primitive Alloy Smelter works much like the Primitive Smelter. Its starting maximum temperature is 900°C, and you can raise it with chimneys.

Each Reinforced Brick Chimney stacked on top raises the maximum temperature by 50°C. You can use up to four reinforced chimneys.

<BlockImage id="ytech:reinforced_brick_chimney" scale="5" />

**Important.** Place the reinforced chimneys first, then add regular Brick Chimneys above them to reach the highest temperature. This works on both smelters.

***

<Column alignItems="center" fullWidth={true}>
## <Color id="green">Primitive Alloy Smelter Structure</Color>

<GameScene zoom="3" interactive={true}>
    <ImportStructure src="assets/nbt/primitive_alloy_smelter.nbt" />
</GameScene>
</Column>

## <Color id="green">Products of the Alloy Smelter</Color>

<ItemGrid>
  <ItemIcon id="ytech:bronze_ingot" />
  <ItemIcon id="ytech:iron_bloom" />
</ItemGrid>