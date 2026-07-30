---
navigation:
  title: Примитивная плавильня
  icon: "ytech:primitive_alloy_smelter"
  parent: index.md
  position: 6
item_ids:
  - ytech:primitive_alloy_smelter
  - ytech:reinforced_brick_chimney
  - ytech:bronze_ingot
  - ytech:iron_bloom
---

# Примитивная плавильня

В данном руководстве расписана основная информация про <ItemLink id="ytech:primitive_alloy_smelter" /> из мода [YTech](index.md).

***

Примитивная плавильня необходима для выплавки бронзы и железного купороса.

<BlockImage id="ytech:primitive_alloy_smelter" scale="5" />

***

## <Color id="green">Усиленный кирпичный дымоход</Color>

Примитивная плавильня имеет механику температуры, аналогичную примитивной печки. Изначальная максимальная температура плавильни - 900 градусов, но её можно увеличить. 

Каждый усиленный дымоход, поставленный сверху печи, добавляет +50 градусов к максимальной температуре печи. Максимальное число усиленных дымоходов - 4 штуки. 

<BlockImage id="ytech:reinforced_brick_chimney" scale="5" />

**Важно**: Усиленные дымоходы необходимо ставить первыми, а чтобы повысить температуру до максимума - после усиленных необходимо поставить обычные дымоходы. Работает как для плавильни, так и для печи.

***

<Column alignItems="center" fullWidth={true}>
## <Color id="green">Структура примитивной плавильни</Color>

<GameScene zoom="3" interactive={true}>
    <ImportStructure src="assets/nbt/primitive_alloy_smelter.nbt" />
</GameScene>
</Column>

## <Color id="green">Предметы, выплавляемые в плавильне</Color>

<ItemGrid>
  <ItemIcon id="ytech:bronze_ingot" />
  <ItemIcon id="ytech:iron_bloom" />
</ItemGrid>