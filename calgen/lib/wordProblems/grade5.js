import {
  expandTemplates,
  fmt,
  fmtTenths,
  makeTemplates,
  person,
  problem,
  rand,
} from './helpers.js'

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

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))
const lcm = (a, b) => (a * b) / gcd(a, b)

const makeGcdPair = () => {
  const base = rand(2, 8)
  const factorA = rand(2, 5)
  let factorB = rand(2, 6)
  if (factorB === factorA) {
    factorB += 1
  }
  const a = base * factorA
  const b = base * factorB
  return { a, b, answer: gcd(a, b) }
}

const makeLcmPair = (min, max) => {
  const a = rand(min, max)
  let b = rand(min, max)
  while (b === a) {
    b = rand(min, max)
  }
  return { a, b, total: lcm(a, b) }
}

const ropeFactorTemplates = [
  { item: '绳子', measure: '根', unit: '米' },
  { item: '彩带', measure: '条', unit: '米' },
  { item: '铁丝', measure: '根', unit: '分米' },
].map(context => () => {
  const { a, b, answer } = makeGcdPair()
  return problem(
    `有两${context.measure}${context.item}，一${context.measure}长${a}${context.unit}，另一${context.measure}长${b}${context.unit}。要把它们剪成同样长的小段且没有剩余，每段最长多少${context.unit}？`,
    [a, b, answer]
  )
})

const tileFactorTemplates = [
  { item: '地砖', unit: '分米' },
  { item: '纸片', unit: '厘米' },
  { item: '木板', unit: '分米' },
].map(context => () => {
  const length = rand(2, 12)
  let width = rand(2, 12)
  while (width === length) {
    width = rand(2, 12)
  }
  return problem(
    `一种长方形${context.item}长${length}${context.unit}，宽${width}${context.unit}。用这种${context.item}铺成一个正方形，正方形的边长最小是多少${context.unit}？`,
    [length, width, lcm(length, width)]
  )
})

const candyFactorTemplates = [
  { item: '糖果', unit: '颗' },
  { item: '苹果', unit: '个' },
  { item: '贴纸', unit: '张' },
].map(context => () => {
  const { a, b, total } = makeLcmPair(3, 9)
  return problem(
    `有一些${context.item}，平均分给${a}个小朋友或${b}个小朋友都正好分完。这些${context.item}最少有多少${context.unit}？`,
    [a, b, total]
  )
})

const groupingFactorTemplates = [
  () => {
    const { a, b, answer } = makeGcdPair()
    return problem(
      `有${a}名男生和${b}名女生分别排队，要使每队人数相同且每队人数最多，每队最多有多少人？`,
      [a, b, answer]
    )
  },
  () => {
    const { a, b, answer } = makeGcdPair()
    return problem(
      `有${a}朵红花和${b}朵黄花分别扎成花束，要使每束朵数相同且每束朵数最多，每束最多有多少朵？`,
      [a, b, answer]
    )
  },
  () => {
    const { a, b, answer } = makeGcdPair()
    return problem(
      `有${a}本故事书和${b}本科技书分别打包，要使每包本数相同且每包本数最多，每包最多有多少本？`,
      [a, b, answer]
    )
  },
]

const busFactorTemplates = [
  { first: '1路公交车', second: '2路公交车' },
  { first: '3路公交车', second: '5路公交车' },
  { first: '6路公交车', second: '8路公交车' },
].map(context => () => {
  const { a, b, total } = makeLcmPair(4, 15)
  return problem(
    `${context.first}每${a}分钟发一班车，${context.second}每${b}分钟发一班车。两路车同时发车后，至少再过多长时间又同时发车？`,
    [a, b, total]
  )
})

const factorTemplates = [
  ...ropeFactorTemplates,
  ...tileFactorTemplates,
  ...candyFactorTemplates,
  ...groupingFactorTemplates,
  ...busFactorTemplates,
]

const surfaceContexts = [
  { cuboid: '长方体纸箱', cube: '正方体礼品盒', openCuboid: '无盖长方体鱼缸', material: '玻璃', unit: '分米' },
  { cuboid: '长方体木箱', cube: '正方体木块', openCuboid: '无盖长方体水槽', material: '铁皮', unit: '分米' },
  { cuboid: '长方体包装盒', cube: '正方体包装盒', openCuboid: '无盖长方体收纳盒', material: '纸板', unit: '厘米' },
  { cuboid: '长方体储物箱', cube: '正方体储物箱', openCuboid: '无盖长方体工具箱', material: '木板', unit: '分米' },
  { cuboid: '长方体集装箱', cube: '正方体集装箱', openCuboid: '无盖长方体蓄水池', material: '瓷砖', unit: '米' },
]

const surfacePatterns = [
  context => {
    const length = rand(3, 12)
    const width = rand(2, 8)
    const height = rand(2, 10)
    const surface = 2 * (length * width + length * height + width * height)
    return problem(
      `一个${context.cuboid}，长${length}${context.unit}，宽${width}${context.unit}，高${height}${context.unit}。它的表面积是多少平方${context.unit}？`,
      [length, width, height, surface]
    )
  },
  context => {
    const edge = rand(2, 10)
    return problem(
      `一个${context.cube}的棱长是${edge}${context.unit}，它的表面积是多少平方${context.unit}？`,
      [edge, 6 * edge * edge]
    )
  },
  context => {
    const length = rand(3, 12)
    const width = rand(2, 8)
    const height = rand(2, 10)
    const surface = length * width + 2 * (length * height + width * height)
    return problem(
      `做一个${context.openCuboid}，长${length}${context.unit}，宽${width}${context.unit}，高${height}${context.unit}，至少需要多少平方${context.unit}${context.material}？`,
      [length, width, height, surface]
    )
  },
]

const polygonContexts = [
  { object: '菜地', unit: '米' },
  { object: '花坛', unit: '米' },
  { object: '广告牌', unit: '分米' },
  { object: '纸片', unit: '厘米' },
  { object: '钢板', unit: '厘米' },
]

const polygonPatterns = [
  context => {
    const base = rand(4, 20)
    const height = rand(3, 12)
    return problem(
      `一块平行四边形${context.object}，底是${base}${context.unit}，高是${height}${context.unit}。它的面积是多少平方${context.unit}？`,
      [base, height, base * height]
    )
  },
  context => {
    let base = rand(4, 20)
    const height = rand(3, 12)
    if ((base * height) % 2 !== 0) {
      base += 1
    }
    return problem(
      `一块三角形${context.object}，底是${base}${context.unit}，高是${height}${context.unit}。它的面积是多少平方${context.unit}？`,
      [base, height, (base * height) / 2]
    )
  },
  context => {
    const upper = rand(3, 10)
    let lower = upper + rand(1, 8)
    const height = rand(3, 12)
    if (((upper + lower) * height) % 2 !== 0) {
      lower += 1
    }
    return problem(
      `一块梯形${context.object}，上底是${upper}${context.unit}，下底是${lower}${context.unit}，高是${height}${context.unit}。它的面积是多少平方${context.unit}？`,
      [upper, lower, height, ((upper + lower) * height) / 2]
    )
  },
]

const compositeContexts = [
  { object: '菜地', unit: '米' },
  { object: '花坛', unit: '米' },
  { object: '广告牌', unit: '分米' },
  { object: '纸片', unit: '厘米' },
  { object: '钢板', unit: '厘米' },
]

const compositePatterns = [
  context => {
    const length = rand(6, 15)
    const width = rand(3, 8)
    const secondLength = rand(2, length - 1)
    const secondWidth = rand(2, width - 1)
    const area = length * width + secondLength * secondWidth
    return problem(
      `一块L形${context.object}可以分成两个长方形，第一个长${length}${context.unit}、宽${width}${context.unit}，第二个长${secondLength}${context.unit}、宽${secondWidth}${context.unit}。它的面积是多少平方${context.unit}？`,
      [length, width, secondLength, secondWidth, area]
    )
  },
  context => {
    const length = rand(6, 15)
    const width = rand(3, 8)
    let base = rand(3, 10)
    const height = rand(2, 8)
    if ((base * height) % 2 !== 0) {
      base += 1
    }
    const area = length * width + (base * height) / 2
    return problem(
      `一块${context.object}由一个长${length}${context.unit}、宽${width}${context.unit}的长方形和一个底${base}${context.unit}、高${height}${context.unit}的三角形组成。它的面积是多少平方${context.unit}？`,
      [length, width, base, height, area]
    )
  },
  context => {
    const length = rand(10, 20)
    const width = rand(6, 12)
    const cutLength = rand(2, length - 2)
    const cutWidth = rand(2, width - 2)
    const area = length * width - cutLength * cutWidth
    return problem(
      `从一块长${length}${context.unit}、宽${width}${context.unit}的长方形${context.object}中剪去一个长${cutLength}${context.unit}、宽${cutWidth}${context.unit}的长方形，剩下部分的面积是多少平方${context.unit}？`,
      [length, width, cutLength, cutWidth, area]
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
    {
      id: 'g5-factor',
      label: '因数和倍数',
      templates: makeTemplates('g5-factor', factorTemplates),
    },
    {
      id: 'g5-surface',
      label: '长方体和正方体的表面积',
      templates: expandTemplates('g5-surface', surfaceContexts, surfacePatterns),
    },
    {
      id: 'g5-polygon',
      label: '多边形面积',
      templates: expandTemplates('g5-polygon', polygonContexts, polygonPatterns),
    },
    {
      id: 'g5-composite',
      label: '组合图形面积',
      templates: expandTemplates('g5-composite', compositeContexts, compositePatterns),
    },
  ],
}

export default grade5
