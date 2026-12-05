---
navigation:
  title: Примитивная печь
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

# Примитивная печь

В данном руководстве расписана основная информация про <ItemLink id="ytech:primitive_smelter" /> из мода [YTech](index.md).

***

Примитивная печь необходима для выплавки некоторых предметов в начале игры. 

<BlockImage id="ytech:primitive_smelter" scale="5" />

***

## <Color id="green">Кирпичный дымоход</Color>

Примитивная печь имеет механику температуры. Изначальная максимальная температура печи - 900 градусов, но её можно увеличить. 

Каждый <ItemLink id="ytech:brick_chimney" />, поставленный сверху печи, добавляет +50 градусов к максимальной температуре печи. Максимальное число дымоходов - 4 штуки. 

<BlockImage id="ytech:brick_chimney" scale="5" />

***

<Column alignItems="center" fullWidth={true}>
## <Color id="green">Структура примитивной печи</Color>

<GameScene zoom="3" interactive={true}>
    <ImportStructure src="assets/nbt/primitive_smelter.nbt" />
</GameScene>
</Column>

***

## <Color id="green">Шаблоны для литья</Color>

Для части рецептов в примитивной печи необходимы специальные шаблоны, которые нужно положить в специальный нижний слот печи. 

Существует 2 вида шаблонов:

1. **Шаблоны из песка**

<ItemGrid>
  <ItemIcon id="ytech:ingot_sand_mold" />
  <ItemIcon id="ytech:sword_blade_sand_mold" />
  <ItemIcon id="ytech:pickaxe_head_sand_mold" />
  <ItemIcon id="ytech:axe_head_sand_mold" />
  <ItemIcon id="ytech:hammer_head_sand_mold" />
</ItemGrid>

2. **Шаблоны из глины**

<ItemGrid>
  <ItemIcon id="ytech:ingot_clay_mold" />
  <ItemIcon id="ytech:sword_blade_clay_mold" />
  <ItemIcon id="ytech:pickaxe_head_clay_mold" />
  <ItemIcon id="ytech:axe_head_clay_mold" />
  <ItemIcon id="ytech:hammer_head_clay_mold" />
</ItemGrid>

*P.S. В данной сборке отключены все шаблоны, кроме шаблона слитка из песка. По мере игры вам будут открыты формы для литья из мода <Color id="gold">**Prodictive Metalworks**</Color>!*