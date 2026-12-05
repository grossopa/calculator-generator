import {
  expandTemplates,
  fmt,
  makeTemplates,
  pick,
  problem,
  rand,
  round2,
} from './helpers.js'

const discountLabel = discount => (discount === 80 ? '八折' : '九折')
const goods = () => pick([
  { name: '衣服', word: '件' },
  { name: '书包', word: '个' },
  { name: '玩具', word: '个' },
])

const discountTemplates = [
  () => {
    const item = goods()
    const price = rand(10, 60) * 10
    const discount = pick([80, 90])
    const current = (price * discount) / 100
    return problem(
      `一${item.word}${item.name}原价${price}元，现在打${discountLabel(discount)}出售，现价多少元？`,
      [price, discount, current]
    )
  },
  () => {
    const item = goods()
    const price = rand(10, 60) * 10
    const discount = pick([80, 90])
    const current = (price * discount) / 100
    return problem(
      `一${item.word}${item.name}原价${price}元，现价${current}元，相当于打几折？`,
      [price, current, discount]
    )
  },
  () => {
    const item = goods()
    const price = rand(10, 60) * 10
    const discount = pick([80, 90])
    const current = (price * discount) / 100
    return problem(
      `一${item.word}${item.name}原价${price}元，现在打${discountLabel(discount)}出售，便宜了多少元？`,
      [price, current, price - current]
    )
  },
  () => {
    const item = goods()
    const price = rand(10, 60) * 10
    const discount = pick([80, 90])
    const current = (price * discount) / 100
    return problem(
      `一${item.word}${item.name}原价${price}元，现价${current}元，现价是原价的百分之几？`,
      [price, current, discount]
    )
  },
  () => {
    const item = goods()
    const price = rand(10, 60) * 10
    const discount = pick([80, 90])
    const current = (price * discount) / 100
    return problem(
      `一${item.word}${item.name}原价${price}元，现价${current}元，现价比原价便宜百分之几？`,
      [price, current, 100 - discount]
    )
  },
]

const attendanceTemplates = [
  () => {
    const total = 50
    const present = rand(45, 50)
    return problem(
      `六（1）班共有${total}人，今天出勤${present}人。今天的出勤率是多少？`,
      [present, total, (present / total) * 100]
    )
  },
  () => {
    const total = 50
    const rate = pick([90, 92, 94, 96, 98, 100])
    const present = (total * rate) / 100
    return problem(
      `六（1）班共有${total}人，今天的出勤率是${rate}%。出勤多少人？`,
      [total, rate, present]
    )
  },
  () => {
    const total = 50
    const absent = rand(1, 5)
    const present = total - absent
    return problem(
      `六（1）班共有${total}人，今天有${absent}人请假。出勤率是多少？`,
      [total, absent, (present / total) * 100]
    )
  },
  () => {
    const total = 50
    const present = rand(45, 50)
    const absent = total - present
    return problem(
      `六（1）班今天出勤${present}人，缺勤${absent}人。出勤率是多少？`,
      [present, absent, (present / total) * 100]
    )
  },
  () => {
    const total = 50
    const rate = pick([90, 92, 94, 96, 98, 100])
    const absent = (total * (100 - rate)) / 100
    return problem(
      `六（1）班共有${total}人，出勤率是${rate}%。缺勤多少人？`,
      [total, rate, absent]
    )
  },
]

const boysTemplates = [
  () => {
    const total = 50
    const boys = pick([20, 25, 30, 35])
    return problem(
      `六（1）班共有${total}人，其中男生${boys}人。男生人数占全班人数的百分之几？`,
      [boys, total, (boys / total) * 100]
    )
  },
  () => {
    const total = 50
    const boys = pick([20, 25, 30, 35])
    const girls = total - boys
    return problem(
      `六（1）班共有${total}人，其中男生${boys}人。女生人数占全班人数的百分之几？`,
      [boys, girls, total, (girls / total) * 100]
    )
  },
  () => {
    const total = 50
    const rate = pick([40, 50, 60, 70])
    const boys = (total * rate) / 100
    return problem(
      `六（1）班共有${total}人，男生人数占${rate}%。男生有多少人？`,
      [total, rate, boys]
    )
  },
  () => {
    const total = 50
    const boys = pick([20, 25, 30, 35])
    const girls = total - boys
    return problem(
      `六（1）班有男生${boys}人，女生${girls}人。女生人数占全班人数的百分之几？`,
      [boys, girls, (girls / total) * 100]
    )
  },
  () => {
    const rate = pick([40, 50, 60, 70])
    return problem(
      `六（1）班男生人数占全班的${rate}%，女生人数占全班的百分之几？`,
      [rate, 100 - rate]
    )
  },
]

const passTemplates = [
  () => {
    const total = 50
    const passed = rand(40, 50)
    return problem(
      `六（1）班共有${total}人参加数学测验，及格${passed}人。及格率是多少？`,
      [passed, total, (passed / total) * 100]
    )
  },
  () => {
    const total = 50
    const rate = pick([80, 84, 88, 90, 92, 96, 100])
    const passed = (total * rate) / 100
    return problem(
      `六（1）班共有${total}人参加数学测验，及格率是${rate}%。及格多少人？`,
      [total, rate, passed]
    )
  },
  () => {
    const total = 50
    const failed = rand(1, 10)
    const passed = total - failed
    return problem(
      `六（1）班共有${total}人参加数学测验，不及格${failed}人。及格率是多少？`,
      [total, failed, (passed / total) * 100]
    )
  },
  () => {
    const total = 50
    const rate = pick([80, 84, 88, 90, 92, 96, 100])
    const failed = (total * (100 - rate)) / 100
    return problem(
      `六（1）班共有${total}人参加数学测验，及格率是${rate}%。不及格多少人？`,
      [total, rate, failed]
    )
  },
  () => {
    const total = 50
    const passed = rand(40, 49)
    const failed = total - passed
    return problem(
      `六（1）班参加数学测验的有${passed}人及格，${failed}人不及格。及格率是多少？`,
      [passed, failed, (passed / total) * 100]
    )
  },
]

const sugarTemplates = [
  () => {
    const sugar = pick([20, 24, 30, 40, 50])
    const water = 200 - sugar
    return problem(
      `把${sugar}克糖放入${water}克水中，糖水的含糖率是多少？`,
      [sugar, water, (sugar / 200) * 100]
    )
  },
  () => {
    const rate = pick([10, 12, 15, 20, 25])
    const total = 200
    const sugar = (total * rate) / 100
    return problem(
      `要配制含糖率${rate}%的糖水${total}克，需要糖多少克？`,
      [rate, total, sugar]
    )
  },
  () => {
    const sugar = pick([20, 24, 30, 40, 50])
    const total = 200
    const rate = (sugar / total) * 100
    return problem(
      `有糖${sugar}克，要配成含糖率${rate}%的糖水，可以配成多少克糖水？`,
      [sugar, rate, total]
    )
  },
  () => {
    const sugar = pick([20, 24, 30, 40, 50])
    const water = 200 - sugar
    return problem(
      `把${sugar}克糖放入${water}克水中，水占糖水的百分之几？`,
      [sugar, water, (water / 200) * 100]
    )
  },
  () => {
    const rate = pick([10, 12, 15, 20, 25])
    const total = 200
    const water = total - (total * rate) / 100
    return problem(
      `要配制含糖率${rate}%的糖水${total}克，需要水多少克？`,
      [rate, total, water]
    )
  },
]

const ratioContexts = [
  { aName: '五年级', bName: '六年级', unit: '本', ratioA: 2, ratioB: 3, ratioLabel: '五年级和六年级的图书本数比', wholeItem: '图书', distributeVerb: '分给' },
  { aName: '甲组', bName: '乙组', unit: '张', ratioA: 3, ratioB: 5, ratioLabel: '甲组和乙组的贴纸数量比', wholeItem: '贴纸', distributeVerb: '分给' },
  { aName: '红球', bName: '黄球', unit: '个', ratioA: 3, ratioB: 4, ratioLabel: '红球和黄球的数量比', wholeItem: '球', distributeVerb: '分成' },
  { aName: '苹果', bName: '梨', unit: '个', ratioA: 2, ratioB: 5, ratioLabel: '苹果和梨的数量比', wholeItem: '水果', distributeVerb: '分成' },
  { aName: '故事书', bName: '科技书', unit: '本', ratioA: 4, ratioB: 5, ratioLabel: '故事书和科技书的本数比', wholeItem: '图书', distributeVerb: '分成' },
]

const ratioPatterns = [
  context => {
    const factor = rand(2, 10)
    const a = context.ratioA * factor
    const b = context.ratioB * factor
    return problem(
      `${context.ratioLabel}是${context.ratioA}:${context.ratioB}。${context.aName}有${a}${context.unit}，${context.bName}有多少${context.unit}？`,
      [a, b]
    )
  },
  context => {
    const factor = rand(2, 10)
    const total = (context.ratioA + context.ratioB) * factor
    const a = context.ratioA * factor
    return problem(
      `把${total}${context.unit}${context.wholeItem}按${context.ratioA}:${context.ratioB}${context.distributeVerb}${context.aName}和${context.bName}，${context.aName}有多少${context.unit}？`,
      [total, a]
    )
  },
  context => {
    const factor = rand(2, 10)
    const a = context.ratioA * factor
    const b = context.ratioB * factor
    return problem(
      `${context.aName}有${a}${context.unit}，${context.ratioLabel}是${context.ratioA}:${context.ratioB}。${context.bName}有多少${context.unit}？`,
      [a, b]
    )
  },
  context => {
    const factor = rand(2, 10)
    const difference = (context.ratioB - context.ratioA) * factor
    const a = context.ratioA * factor
    const b = context.ratioB * factor
    return problem(
      `${context.ratioLabel}是${context.ratioA}:${context.ratioB}，${context.bName}比${context.aName}多${difference}${context.unit}。${context.aName}有多少${context.unit}？`,
      [difference, a, b]
    )
  },
  context => {
    const factor = rand(2, 10)
    const total = (context.ratioA + context.ratioB) * factor
    const b = context.ratioB * factor
    return problem(
      `${context.aName}和${context.bName}一共有${total}${context.unit}，${context.ratioLabel}是${context.ratioA}:${context.ratioB}。${context.bName}有多少${context.unit}？`,
      [total, b]
    )
  },
]

const circleContexts = [
  { object: '花坛', unit: '米' },
  { object: '桌面', unit: '分米' },
  { object: '车轮', unit: '分米' },
  { object: '水池', unit: '米' },
  { object: '餐盘', unit: '厘米' },
]

const circlePatterns = [
  context => {
    const radius = rand(2, 10)
    const circumference = round2(2 * 3.14 * radius)
    return problem(
      `一个圆形${context.object}的半径是${radius}${context.unit}，它的周长是多少${context.unit}？（π取3.14）`,
      [radius, circumference]
    )
  },
  context => {
    const radius = rand(1, 10)
    const area = round2(3.14 * radius * radius)
    return problem(
      `一个圆形${context.object}的半径是${radius}${context.unit}，它的面积是多少平方${context.unit}？（π取3.14）`,
      [radius, area]
    )
  },
  context => {
    const radius = rand(1, 10)
    const diameter = radius * 2
    const circumference = round2(3.14 * diameter)
    return problem(
      `一个圆形${context.object}的直径是${diameter}${context.unit}，它的周长是多少${context.unit}？（π取3.14）`,
      [diameter, circumference]
    )
  },
  context => {
    const radius = rand(1, 10)
    const diameter = radius * 2
    const area = round2(3.14 * radius * radius)
    return problem(
      `一个圆形${context.object}的直径是${diameter}${context.unit}，它的面积是多少平方${context.unit}？（π取3.14）`,
      [diameter, radius, area]
    )
  },
  context => {
    const radius = rand(1, 10)
    const circumference = round2(2 * 3.14 * radius)
    return problem(
      `一个圆形${context.object}的周长是${fmt(circumference)}${context.unit}，它的半径是多少${context.unit}？（π取3.14）`,
      [circumference, radius]
    )
  },
]

const cylinderContexts = [
  { object: '水桶', unit: '分米' },
  { object: '罐子', unit: '分米' },
  { object: '柱子', unit: '米' },
  { object: '蛋糕', unit: '厘米' },
  { object: '笔筒', unit: '厘米' },
]

const cylinderPatterns = [
  context => {
    const radius = rand(2, 6)
    const height = rand(5, 20)
    const volume = round2(3.14 * radius * radius * height)
    return problem(
      `一个圆柱形${context.object}的底面半径是${radius}${context.unit}，高${height}${context.unit}。它的体积是多少立方${context.unit}？（π取3.14）`,
      [radius, height, volume]
    )
  },
  context => {
    const radius = rand(1, 6)
    const diameter = radius * 2
    const height = rand(5, 15)
    const volume = round2(3.14 * radius * radius * height)
    return problem(
      `一个圆柱形${context.object}的底面直径是${diameter}${context.unit}，高${height}${context.unit}。它的体积是多少立方${context.unit}？（π取3.14）`,
      [diameter, radius, height, volume]
    )
  },
  context => {
    const radius = rand(1, 6)
    const circumference = round2(2 * 3.14 * radius)
    const height = rand(5, 15)
    const volume = round2(3.14 * radius * radius * height)
    return problem(
      `一个圆柱形${context.object}的底面周长是${fmt(circumference)}${context.unit}，高${height}${context.unit}。它的体积是多少立方${context.unit}？（π取3.14）`,
      [circumference, radius, height, volume]
    )
  },
  context => {
    const radius = rand(1, 6)
    const baseArea = round2(3.14 * radius * radius)
    const height = rand(5, 15)
    const volume = round2(baseArea * height)
    return problem(
      `一个圆柱形${context.object}的底面积是${fmt(baseArea)}平方${context.unit}，高${height}${context.unit}。它的体积是多少立方${context.unit}？（π取3.14）`,
      [baseArea, height, volume]
    )
  },
  context => {
    const radiusA = rand(2, 6)
    const heightA = rand(5, 15)
    const radiusB = rand(1, 5)
    const heightB = rand(5, 15)
    const volumeA = round2(3.14 * radiusA * radiusA * heightA)
    const volumeB = round2(3.14 * radiusB * radiusB * heightB)
    return problem(
      `一个圆柱形${context.object}的底面半径是${radiusA}${context.unit}，高${heightA}${context.unit}；另一个圆柱形${context.object}的底面半径是${radiusB}${context.unit}，高${heightB}${context.unit}。它们的体积相差多少立方${context.unit}？（π取3.14）`,
      [radiusA, heightA, radiusB, heightB, volumeA, volumeB, round2(Math.abs(volumeA - volumeB))]
    )
  },
]

const interestTemplates = ['王阿姨', '李叔叔', '张爷爷'].flatMap(name => [
  () => {
    const principal = rand(2, 10) * 1000
    const years = rand(1, 5)
    const rate = pick([2, 3, 4, 5])
    const interest = (principal * rate * years) / 100
    return problem(
      `${name}把${principal}元存入银行，定期${years}年，年利率${rate}%。到期时可得利息多少元？`,
      [principal, years, rate, interest]
    )
  },
  () => {
    const principal = rand(2, 10) * 1000
    const years = rand(1, 5)
    const rate = pick([2, 3, 4, 5])
    const interest = (principal * rate * years) / 100
    return problem(
      `${name}把${principal}元存入银行，定期${years}年，年利率${rate}%。到期时一共可以取回多少元？`,
      [principal, years, rate, principal + interest]
    )
  },
  () => {
    const principal = rand(2, 10) * 1000
    const years = rand(1, 5)
    const rate = pick([2, 3, 4, 5])
    const interest = (principal * rate * years) / 100
    return problem(
      `${name}把一笔钱存入银行，定期${years}年，年利率${rate}%。到期时得到利息${interest}元。这笔钱的本金是多少元？`,
      [years, rate, interest, principal]
    )
  },
])

const taxTemplates = ['一家商店', '一家饭店', '一家书店'].flatMap(business => [
  () => {
    const revenue = rand(20, 100) * 1000
    const rate = pick([3, 4, 5])
    const tax = (revenue * rate) / 100
    return problem(
      `${business}某月的营业额是${revenue}元，按营业额的${rate}%缴纳营业税，应缴税多少元？`,
      [revenue, rate, tax]
    )
  },
  () => {
    const revenue = rand(20, 100) * 1000
    const rate = pick([3, 4, 5])
    const tax = (revenue * rate) / 100
    return problem(
      `${business}某月的营业额是${revenue}元，按${rate}%缴纳营业税后，还剩多少元？`,
      [revenue, rate, revenue - tax]
    )
  },
])

const businessTemplates = [...interestTemplates, ...taxTemplates]

const scaleContexts = [
  { mapName: '地图' },
  { mapName: '城市交通图' },
  { mapName: '景区导览图' },
  { mapName: '区域规划图' },
  { mapName: '公路路线图' },
]

const scalePatterns = [
  context => {
    const denominator = pick([100000, 200000, 500000, 1000000])
    const mapDistance = rand(2, 8)
    const actualDistance = (mapDistance * denominator) / 100000
    return problem(
      `一幅${context.mapName}的比例尺是1:${denominator}，图上两地相距${mapDistance}厘米。实际距离是多少千米？`,
      [mapDistance, denominator, actualDistance]
    )
  },
  context => {
    const denominator = pick([100000, 200000, 500000, 1000000])
    const factor = denominator / 100000
    const actualDistance = factor * rand(2, 8)
    const mapDistance = actualDistance / factor
    return problem(
      `两地实际相距${actualDistance}千米，一幅${context.mapName}的比例尺是1:${denominator}。图上距离是多少厘米？`,
      [actualDistance, denominator, mapDistance]
    )
  },
  context => {
    const denominator = pick([100000, 200000, 500000, 1000000])
    const mapDistance = rand(2, 8)
    const actualDistance = (mapDistance * denominator) / 100000
    return problem(
      `在${context.mapName}上，量得两地的图上距离是${mapDistance}厘米，实际距离是${actualDistance}千米。这幅${context.mapName}的比例尺是多少？`,
      [mapDistance, actualDistance, denominator]
    )
  },
]

const cylinderSurfaceContexts = [
  { object: '罐头盒', unit: '厘米' },
  { object: '茶叶罐', unit: '厘米' },
  { object: '礼品盒', unit: '分米' },
  { object: '木料', unit: '分米' },
  { object: '包装罐', unit: '厘米' },
]

const cylinderSurfacePatterns = [
  context => {
    const radius = rand(1, 6)
    const height = rand(5, 15)
    const surface = round2(2 * 3.14 * radius * (radius + height))
    return problem(
      `一个圆柱形${context.object}的底面半径是${radius}${context.unit}，高${height}${context.unit}。它的表面积是多少平方${context.unit}？（π取3.14）`,
      [radius, height, surface]
    )
  },
  context => {
    const radius = rand(1, 6)
    const diameter = radius * 2
    const height = rand(5, 15)
    const surface = round2(2 * 3.14 * radius * (radius + height))
    return problem(
      `一个圆柱形${context.object}的底面直径是${diameter}${context.unit}，高${height}${context.unit}。它的表面积是多少平方${context.unit}？（π取3.14）`,
      [diameter, radius, height, surface]
    )
  },
  context => {
    const radius = rand(1, 6)
    const circumference = round2(2 * 3.14 * radius)
    const height = rand(5, 15)
    const surface = round2(2 * 3.14 * radius * radius + circumference * height)
    return problem(
      `一个圆柱形${context.object}的底面周长是${fmt(circumference)}${context.unit}，高${height}${context.unit}。它的表面积是多少平方${context.unit}？（π取3.14）`,
      [circumference, height, surface]
    )
  },
]

const profitContexts = [
  { item: '衣服', measure: '件' },
  { item: '书包', measure: '个' },
  { item: '玩具', measure: '个' },
  { item: '鞋子', measure: '双' },
  { item: '台灯', measure: '盏' },
]

const profitPatterns = [
  context => {
    const cost = rand(2, 20) * 20
    const rate = pick([20, 25, 50])
    const profit = (cost * rate) / 100
    const selling = cost + profit
    return problem(
      `一${context.measure}${context.item}的进价是${cost}元，售价是${selling}元。它的利润是多少元？`,
      [cost, selling, profit]
    )
  },
  context => {
    const cost = rand(2, 20) * 20
    const rate = pick([20, 25, 50])
    const profit = (cost * rate) / 100
    const selling = cost + profit
    return problem(
      `一${context.measure}${context.item}的进价是${cost}元，按${rate}%的利润率定价，售价是多少元？`,
      [cost, rate, selling]
    )
  },
  context => {
    const cost = rand(2, 20) * 20
    const rate = pick([20, 25, 50])
    const profit = (cost * rate) / 100
    const selling = cost + profit
    return problem(
      `一${context.measure}${context.item}的售价是${selling}元，利润率是${rate}%。它的进价是多少元？`,
      [selling, rate, cost]
    )
  },
]

const grade6 = {
  grade: 6,
  label: '六年级',
  knowledgePoints: [
    {
      id: 'g6-percentage',
      label: '百分数应用题',
      templates: makeTemplates('g6-percentage', [
        ...discountTemplates,
        ...attendanceTemplates,
        ...boysTemplates,
        ...passTemplates,
        ...sugarTemplates,
      ]),
    },
    {
      id: 'g6-ratio',
      label: '比和比例',
      templates: expandTemplates('g6-ratio', ratioContexts, ratioPatterns),
    },
    {
      id: 'g6-circle',
      label: '圆的周长和面积',
      templates: expandTemplates('g6-circle', circleContexts, circlePatterns),
    },
    {
      id: 'g6-cylinder',
      label: '圆柱的体积',
      templates: expandTemplates('g6-cylinder', cylinderContexts, cylinderPatterns),
    },
    {
      id: 'g6-business',
      label: '利息和纳税',
      templates: makeTemplates('g6-business', businessTemplates),
    },
    {
      id: 'g6-scale',
      label: '比例尺',
      templates: expandTemplates('g6-scale', scaleContexts, scalePatterns),
    },
    {
      id: 'g6-cylinder-surface',
      label: '圆柱的表面积',
      templates: expandTemplates('g6-cylinder-surface', cylinderSurfaceContexts, cylinderSurfacePatterns),
    },
    {
      id: 'g6-profit',
      label: '利润问题',
      templates: expandTemplates('g6-profit', profitContexts, profitPatterns),
    },
  ],
}

export default grade6
