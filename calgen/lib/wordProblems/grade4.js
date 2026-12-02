import {
  AVERAGE_OFFSETS,
  expandTemplates,
  fmt,
  listValues,
  pick,
  problem,
  rand,
} from './helpers.js'
import { divisionPatterns, multiplicationPatterns } from './operations.js'

const multiplyThreeContexts = [
  { item: '牛奶', unit: '瓶', group: '箱', perRange: [120, 899], groupRange: [12, 99] },
  { item: '作业本', unit: '本', group: '包', perRange: [120, 899], groupRange: [12, 99] },
  { item: '苹果', unit: '个', group: '箱', perRange: [120, 899], groupRange: [12, 99] },
  { item: '矿泉水', unit: '瓶', group: '箱', perRange: [120, 899], groupRange: [12, 99] },
]

const divideTwoContexts = [
  { item: '矿泉水', unit: '瓶', group: '箱', perRange: [20, 80], groupRange: [12, 30] },
  { item: '鸡蛋', unit: '个', group: '盒', perRange: [20, 80], groupRange: [12, 30] },
  { item: '苹果', unit: '个', group: '箱', perRange: [20, 80], groupRange: [12, 30] },
  { item: '练习本', unit: '本', group: '包', perRange: [20, 80], groupRange: [12, 30] },
]

const mixedContexts = [
  { place: '文具店', item: '铅笔', unit: '支', group: '盒' },
  { place: '水果店', item: '苹果', unit: '千克', group: '箱' },
  { place: '书店', item: '图书', unit: '本', group: '包' },
  { place: '仓库', item: '矿泉水', unit: '瓶', group: '箱' },
]

const mixedPatterns = [
  context => {
    const start = rand(80, 200)
    const sold = rand(20, start - 20)
    const restocked = rand(10, 60)
    return problem(
      `${context.place}原有${start}${context.unit}${context.item}，上午卖出${sold}${context.unit}，下午又运来${restocked}${context.unit}。现在有多少${context.unit}${context.item}？`,
      [start, sold, restocked, start - sold + restocked]
    )
  },
  context => {
    const boxes = rand(2, 9)
    const perBox = rand(5, 20)
    const sold = rand(1, boxes * perBox - 1)
    return problem(
      `${boxes}${context.group}${context.item}，每${context.group}${perBox}${context.unit}，卖出${sold}${context.unit}，还剩多少${context.unit}${context.item}？`,
      [boxes, perBox, sold, boxes * perBox - sold]
    )
  },
  context => {
    const boxes = rand(2, 9)
    const perBox = rand(5, 20)
    const restocked = rand(5, 50)
    return problem(
      `${boxes}${context.group}${context.item}，每${context.group}${perBox}${context.unit}，又运来${restocked}${context.unit}，现在有多少${context.unit}${context.item}？`,
      [boxes, perBox, restocked, boxes * perBox + restocked]
    )
  },
  context => {
    const perGroup = rand(2, 10)
    const totalGroups = rand(5, 20)
    const soldGroups = rand(1, totalGroups - 1)
    const total = perGroup * totalGroups
    return problem(
      `有${total}${context.unit}${context.item}，每${perGroup}${context.unit}装一${context.group}，已经卖出${soldGroups}${context.group}，还剩多少${context.group}？`,
      [total, perGroup, totalGroups, soldGroups, totalGroups - soldGroups]
    )
  },
  context => {
    const sold = rand(5, 30)
    const restocked = sold + rand(1, 30)
    return problem(
      `${context.place}原有${context.item}若干，上午卖出${sold}${context.unit}，下午又运来${restocked}${context.unit}。下午运来的比上午卖出的多多少${context.unit}？`,
      [sold, restocked, restocked - sold]
    )
  },
]

const averageContexts = [
  { name: '小明', item: '数学测验成绩', unit: '分', baseRange: [75, 95] },
  { name: '小红', item: '语文测验成绩', unit: '分', baseRange: [75, 95] },
  { name: '小华', item: '一分钟跳绳成绩', unit: '个', baseRange: [80, 140] },
  { name: '小刚', item: '体重记录', unit: '千克', baseRange: [28, 50] },
]

const makeFourValues = context => {
  const average = rand(...context.baseRange)
  const values = pick(AVERAGE_OFFSETS).map(offset => average + offset)
  return { average, values }
}

const averagePatterns = [
  context => {
    const { average, values } = makeFourValues(context)
    return problem(
      `${context.name}四次${context.item}分别是${listValues(values, context.unit)}。平均每次多少${context.unit}？`,
      [...values, average]
    )
  },
  context => {
    const { average, values } = makeFourValues(context)
    const total = values.reduce((sum, value) => sum + value, 0)
    return problem(
      `${context.name}四次${context.item}的总数是${total}${context.unit}，平均每次多少${context.unit}？`,
      [total, average]
    )
  },
  context => {
    const { average, values } = makeFourValues(context)
    return problem(
      `${context.name}前三次${context.item}分别是${listValues(values.slice(0, 3), context.unit)}。四次平均是${fmt(average)}${context.unit}，第四次是多少${context.unit}？`,
      [...values.slice(0, 3), average, values[3]]
    )
  },
  context => {
    const { average, values } = makeFourValues(context)
    const total = values.reduce((sum, value) => sum + value, 0)
    return problem(
      `${context.name}四次${context.item}的平均数是${fmt(average)}${context.unit}，四次总数是多少${context.unit}？`,
      [average, total]
    )
  },
  context => {
    const { values } = makeFourValues(context)
    const firstAverage = (values[0] + values[1]) / 2
    const secondAverage = (values[2] + values[3]) / 2
    return problem(
      `${context.name}前两次${context.item}的平均数是${fmt(firstAverage)}${context.unit}，后两次的平均数是${fmt(secondAverage)}${context.unit}。后两次平均比前两次多多少${context.unit}？`,
      [firstAverage, secondAverage, secondAverage - firstAverage]
    )
  },
]

const areaContexts = [
  { rect: '长方形菜地', square: '正方形菜地', unit: '米' },
  { rect: '长方形桌面', square: '正方形桌面', unit: '分米' },
  { rect: '长方形手帕', square: '正方形手帕', unit: '分米' },
  { rect: '长方形操场', square: '正方形操场', unit: '米' },
]

const areaPatterns = [
  context => {
    const length = rand(5, 30)
    const width = rand(3, length - 1)
    return problem(
      `一块${context.rect}长${length}${context.unit}，宽${width}${context.unit}。它的面积是多少平方${context.unit}？`,
      [length, width, length * width]
    )
  },
  context => {
    const side = rand(3, 20)
    return problem(
      `一块${context.square}的边长是${side}${context.unit}，它的面积是多少平方${context.unit}？`,
      [side, side * side]
    )
  },
  context => {
    const length = rand(5, 30)
    const width = rand(3, length - 1)
    const area = length * width
    return problem(
      `一块${context.rect}的面积是${area}平方${context.unit}，长${length}${context.unit}，宽是多少${context.unit}？`,
      [area, length, width]
    )
  },
  context => {
    const side = rand(3, 20)
    const area = side * side
    return problem(
      `一块${context.square}的面积是${area}平方${context.unit}，它的边长是多少${context.unit}？`,
      [area, side]
    )
  },
  context => {
    const length = rand(5, 30)
    const width = rand(3, length - 1)
    const side = rand(3, 20)
    const rectArea = length * width
    const squareArea = side * side
    return problem(
      `一块${context.rect}长${length}${context.unit}，宽${width}${context.unit}；一块${context.square}边长${side}${context.unit}。它们的面积相差多少平方${context.unit}？`,
      [rectArea, squareArea, Math.abs(rectArea - squareArea)]
    )
  },
]

const grade4 = {
  grade: 4,
  label: '四年级',
  knowledgePoints: [
    {
      id: 'g4-multiply-three',
      label: '三位数乘两位数',
      templates: expandTemplates('g4-multiply-three', multiplyThreeContexts, multiplicationPatterns),
    },
    {
      id: 'g4-divide-two',
      label: '除数是两位数的除法',
      templates: expandTemplates('g4-divide-two', divideTwoContexts, divisionPatterns),
    },
    {
      id: 'g4-mixed',
      label: '四则混合运算',
      templates: expandTemplates('g4-mixed', mixedContexts, mixedPatterns),
    },
    {
      id: 'g4-average',
      label: '平均数',
      templates: expandTemplates('g4-average', averageContexts, averagePatterns),
    },
    {
      id: 'g4-area',
      label: '长方形和正方形的面积',
      templates: expandTemplates('g4-area', areaContexts, areaPatterns),
    },
  ],
}

export default grade4
