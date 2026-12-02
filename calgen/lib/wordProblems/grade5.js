import { expandTemplates, fmt, fmtTenths, person, problem, rand } from './helpers.js'

const decimalMultiplyContexts = [
  { item: '苹果', measure: '千克', priceLabel: '每千克' },
  { item: '彩带', measure: '米', priceLabel: '每米' },
  { item: '大米', measure: '千克', priceLabel: '每千克' },
  { item: '汽油', measure: '升', priceLabel: '每升' },
]

const decimalMultiplyPatterns = [
  context => {
    const price = rand(15, 99)
    const amount = rand(2, 9)
    return problem(
      `${context.item}${context.priceLabel}${fmtTenths(price)}元，买${amount}${context.measure}需要多少元？`,
      [price / 10, amount, (price * amount) / 10]
    )
  },
  context => {
    const price = rand(15, 99)
    const amount = rand(2, 9)
    return problem(
      `${person()}买了${amount}${context.measure}${context.item}，${context.priceLabel}${fmtTenths(price)}元，一共需要多少元？`,
      [price / 10, amount, (price * amount) / 10]
    )
  },
  context => {
    const price = rand(15, 99)
    const amount = rand(2, 9)
    return problem(
      `${context.priceLabel}${context.item}${fmtTenths(price)}元，${amount}${context.measure}的价钱是多少元？`,
      [price / 10, amount, (price * amount) / 10]
    )
  },
  context => {
    const price = rand(15, 99)
    const amount = rand(2, 9)
    return problem(
      `一种${context.item}${context.priceLabel}${fmtTenths(price)}元，买${amount}${context.measure}应付多少元？`,
      [price / 10, amount, (price * amount) / 10]
    )
  },
  context => {
    const price = rand(15, 99)
    const amount = rand(2, 9)
    return problem(
      `${context.item}的单价是${fmtTenths(price)}元/${context.measure}，数量是${amount}${context.measure}，总价是多少元？`,
      [price / 10, amount, (price * amount) / 10]
    )
  },
]

const divideMoneyContexts = [
  { item: '苹果', measure: '千克' },
  { item: '彩带', measure: '米' },
]

const divideMoneyPatterns = [
  context => {
    const unitPrice = rand(15, 99)
    const amount = rand(2, 9)
    const total = (unitPrice * amount) / 10
    return problem(
      `${fmt(total)}元可以买${amount}${context.measure}${context.item}，每${context.measure}多少元？`,
      [total, amount, unitPrice / 10]
    )
  },
  context => {
    const unitPrice = rand(15, 99)
    const amount = rand(2, 9)
    const total = (unitPrice * amount) / 10
    return problem(
      `${person()}买${amount}${context.measure}${context.item}一共花了${fmt(total)}元，每${context.measure}多少元？`,
      [total, amount, unitPrice / 10]
    )
  },
  context => {
    const unitPrice = rand(15, 99)
    const amount = rand(2, 9)
    const total = (unitPrice * amount) / 10
    return problem(
      `${fmt(total)}元正好买${amount}${context.measure}${context.item}，平均每${context.measure}多少元？`,
      [total, amount, unitPrice / 10]
    )
  },
  context => {
    const unitPrice = rand(15, 99)
    const amount = rand(2, 9)
    const total = (unitPrice * amount) / 10
    return problem(
      `买${amount}${context.measure}${context.item}用了${fmt(total)}元，单价是多少元？`,
      [total, amount, unitPrice / 10]
    )
  },
  context => {
    const unitPrice = rand(15, 99)
    const amount = rand(2, 9)
    const total = (unitPrice * amount) / 10
    return problem(
      `${fmt(total)}元买${amount}${context.measure}${context.item}，平均每${context.measure}多少元？`,
      [total, amount, unitPrice / 10]
    )
  },
]

const divideLengthContexts = [
  { item: '绳子' },
  { item: '丝带' },
]

const divideLengthPatterns = [
  context => {
    const segment = rand(15, 99)
    const count = rand(2, 9)
    const total = (segment * count) / 10
    return problem(
      `一根${fmt(total)}米长的${context.item}平均分成${count}段，每段长多少米？`,
      [total, count, segment / 10]
    )
  },
  context => {
    const segment = rand(15, 99)
    const count = rand(2, 9)
    const total = (segment * count) / 10
    return problem(
      `${fmt(total)}米长的${context.item}平均剪成${count}段，每段长多少米？`,
      [total, count, segment / 10]
    )
  },
  context => {
    const segment = rand(15, 99)
    const count = rand(2, 9)
    const total = (segment * count) / 10
    return problem(
      `${fmt(total)}米长的${context.item}，每段长${fmt(segment / 10)}米，可以分成多少段？`,
      [total, segment / 10, count]
    )
  },
  context => {
    const segment = rand(15, 99)
    const count = rand(2, 9)
    const total = (segment * count) / 10
    return problem(
      `${fmt(total)}米长的${context.item}，每${fmt(segment / 10)}米剪一段，可以剪成多少段？`,
      [total, segment / 10, count]
    )
  },
  context => {
    const segment = rand(15, 99)
    const count = rand(2, 9)
    const total = (segment * count) / 10
    return problem(
      `一根${context.item}长${fmt(total)}米，要剪成${count}段一样长的短${context.item}，每段长多少米？`,
      [total, count, segment / 10]
    )
  },
]

const equationContexts = [
  { subject: '小明', item: '邮票', unit: '张', action: '收集' },
  { subject: '小红', item: '卡片', unit: '张', action: '得到' },
  { subject: '小华', item: '图书', unit: '本', action: '买' },
  { subject: '小刚', item: '玻璃球', unit: '颗', action: '赢' },
]

const equationPatterns = [
  context => {
    const original = rand(20, 100)
    const added = rand(2, 30)
    const total = original + added
    return problem(
      `${context.subject}有一些${context.item}，${context.action}${added}${context.unit}后，现在有${total}${context.unit}。原来有多少${context.unit}？`,
      [added, total, original]
    )
  },
  context => {
    const original = rand(30, 100)
    const given = rand(2, original - 1)
    const left = original - given
    return problem(
      `${context.subject}有一些${context.item}，送出${given}${context.unit}后，还剩${left}${context.unit}。原来有多少${context.unit}？`,
      [given, left, original]
    )
  },
  context => {
    const other = rand(2, 9)
    const times = rand(2, 9)
    const total = other * times
    return problem(
      `${context.subject}的${context.item}数量是另一个同学的${times}倍，另一个同学有${other}${context.unit}。${context.subject}有多少${context.unit}？`,
      [times, other, total]
    )
  },
  context => {
    const perGroup = rand(2, 20)
    const groups = rand(2, 9)
    const total = perGroup * groups
    return problem(
      `${context.subject}把${total}${context.unit}${context.item}平均分成${groups}份，每份多少${context.unit}？`,
      [total, groups, perGroup]
    )
  },
  context => {
    const other = rand(2, 9)
    const times = rand(2, 9)
    const total = other * times
    return problem(
      `${context.subject}有${total}${context.unit}${context.item}，是另一个同学${context.item}数量的${times}倍。另一个同学有多少${context.unit}${context.item}？`,
      [total, times, other]
    )
  },
]

const speedContexts = [
  {
    aName: '小明',
    bName: '小红',
    verb: '走',
    timeUnit: '分钟',
    distanceUnit: '米',
    speedRange: [40, 90],
    timeRange: [5, 30],
  },
  {
    aName: '甲车',
    bName: '乙车',
    verb: '行驶',
    timeUnit: '小时',
    distanceUnit: '千米',
    speedRange: [40, 120],
    timeRange: [2, 6],
  },
  {
    aName: '小华',
    bName: '小丽',
    verb: '骑行',
    timeUnit: '小时',
    distanceUnit: '千米',
    speedRange: [10, 30],
    timeRange: [2, 6],
  },
  {
    aName: '客车',
    bName: '货车',
    verb: '行驶',
    timeUnit: '小时',
    distanceUnit: '千米',
    speedRange: [80, 200],
    timeRange: [2, 8],
  },
]

const speedPatterns = [
  context => {
    const speed = rand(...context.speedRange)
    const time = rand(...context.timeRange)
    return problem(
      `${context.aName}每${context.timeUnit}${context.verb}${speed}${context.distanceUnit}，${time}${context.timeUnit}${context.verb}多少${context.distanceUnit}？`,
      [speed, time, speed * time]
    )
  },
  context => {
    const speed = rand(...context.speedRange)
    const time = rand(...context.timeRange)
    const distance = speed * time
    return problem(
      `${context.aName}${time}${context.timeUnit}${context.verb}了${distance}${context.distanceUnit}，平均每${context.timeUnit}${context.verb}多少${context.distanceUnit}？`,
      [distance, time, speed]
    )
  },
  context => {
    const speed = rand(...context.speedRange)
    const time = rand(...context.timeRange)
    const distance = speed * time
    return problem(
      `${context.aName}要${context.verb}${distance}${context.distanceUnit}，每${context.timeUnit}${context.verb}${speed}${context.distanceUnit}，需要多少${context.timeUnit}？`,
      [distance, speed, time]
    )
  },
  context => {
    const speedA = rand(...context.speedRange)
    const speedB = rand(...context.speedRange)
    const time = rand(...context.timeRange)
    const distance = (speedA + speedB) * time
    return problem(
      `${context.aName}和${context.bName}从两地同时出发相向而行，${context.aName}每${context.timeUnit}${context.verb}${speedA}${context.distanceUnit}，${context.bName}每${context.timeUnit}${context.verb}${speedB}${context.distanceUnit}，${time}${context.timeUnit}后相遇。两地相距多少${context.distanceUnit}？`,
      [speedA, speedB, time, distance]
    )
  },
  context => {
    const speedA = rand(...context.speedRange)
    const speedB = rand(...context.speedRange)
    const time = rand(...context.timeRange)
    const distance = (speedA + speedB) * time
    return problem(
      `两地相距${distance}${context.distanceUnit}，${context.aName}和${context.bName}同时出发相向而行，${context.aName}每${context.timeUnit}${context.verb}${speedA}${context.distanceUnit}，${context.bName}每${context.timeUnit}${context.verb}${speedB}${context.distanceUnit}，多少${context.timeUnit}后相遇？`,
      [distance, speedA, speedB, time]
    )
  },
]

const volumeContexts = [
  { cuboid: '长方体水箱', cube: '正方体礼品盒', unit: '分米' },
  { cuboid: '长方体教室', cube: '正方体储物间', unit: '米' },
  { cuboid: '长方体游泳池', cube: '正方体水池', unit: '米' },
  { cuboid: '长方体沙坑', cube: '正方体纸箱', unit: '分米' },
]

const volumePatterns = [
  context => {
    const length = rand(2, 12)
    const width = rand(2, 8)
    const height = rand(2, 10)
    return problem(
      `一个${context.cuboid}，长${length}${context.unit}，宽${width}${context.unit}，高${height}${context.unit}。它的体积是多少立方${context.unit}？`,
      [length, width, height, length * width * height]
    )
  },
  context => {
    const edge = rand(2, 10)
    return problem(
      `一个${context.cube}的棱长是${edge}${context.unit}，它的体积是多少立方${context.unit}？`,
      [edge, edge * edge * edge]
    )
  },
  context => {
    const length = rand(2, 12)
    const width = rand(2, 8)
    const height = rand(2, 10)
    const volume = length * width * height
    return problem(
      `一个${context.cuboid}的体积是${volume}立方${context.unit}，长${length}${context.unit}，宽${width}${context.unit}，高是多少${context.unit}？`,
      [volume, length, width, height]
    )
  },
  context => {
    const length = rand(2, 12)
    const width = rand(2, 8)
    const height = rand(2, 10)
    const baseArea = length * width
    return problem(
      `一个${context.cuboid}的底面积是${baseArea}平方${context.unit}，高${height}${context.unit}，它的体积是多少立方${context.unit}？`,
      [baseArea, height, baseArea * height]
    )
  },
  context => {
    const edge = rand(2, 10)
    const volume = edge * edge * edge
    return problem(
      `一个${context.cube}的体积是${volume}立方${context.unit}，它的棱长是多少${context.unit}？`,
      [volume, edge]
    )
  },
]

const grade5 = {
  grade: 5,
  label: '五年级',
  knowledgePoints: [
    {
      id: 'g5-decimal-multiply',
      label: '小数乘法',
      templates: expandTemplates('g5-decimal-multiply', decimalMultiplyContexts, decimalMultiplyPatterns),
    },
    {
      id: 'g5-decimal-divide',
      label: '小数除法',
      templates: [
        ...expandTemplates('g5-decimal-divide-money', divideMoneyContexts, divideMoneyPatterns),
        ...expandTemplates('g5-decimal-divide-length', divideLengthContexts, divideLengthPatterns),
      ],
    },
    {
      id: 'g5-equation',
      label: '简易方程',
      templates: expandTemplates('g5-equation', equationContexts, equationPatterns),
    },
    {
      id: 'g5-speed',
      label: '行程问题',
      templates: expandTemplates('g5-speed', speedContexts, speedPatterns),
    },
    {
      id: 'g5-volume',
      label: '长方体和正方体的体积',
      templates: expandTemplates('g5-volume', volumeContexts, volumePatterns),
    },
  ],
}

export default grade5
