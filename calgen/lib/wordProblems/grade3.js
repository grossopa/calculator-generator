import { expandTemplates, fmtTenths, problem, rand } from './helpers.js'
import { divisionPatterns, multiplicationPatterns } from './operations.js'

const multiplyOneContexts = [
  { item: '牛奶', unit: '瓶', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '练习本', unit: '本', group: '包', perRange: [12, 99], groupRange: [2, 9] },
  { item: '苹果', unit: '个', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '鸡蛋', unit: '个', group: '盒', perRange: [12, 99], groupRange: [2, 9] },
]

const divideOneContexts = [
  { item: '图书', unit: '本', group: '包', perRange: [12, 99], groupRange: [2, 9] },
  { item: '苹果', unit: '个', group: '箱', perRange: [12, 99], groupRange: [2, 9] },
  { item: '铅笔', unit: '支', group: '盒', perRange: [12, 99], groupRange: [2, 9] },
  { item: '糖果', unit: '颗', group: '袋', perRange: [12, 99], groupRange: [2, 9] },
]

const multiplyTwoContexts = [
  { item: '矿泉水', unit: '瓶', group: '箱', perRange: [12, 30], groupRange: [12, 30] },
  { item: '面包', unit: '个', group: '袋', perRange: [12, 30], groupRange: [12, 30] },
  { item: '糖果', unit: '颗', group: '盒', perRange: [12, 30], groupRange: [12, 30] },
  { item: '鸡蛋', unit: '个', group: '箱', perRange: [12, 30], groupRange: [12, 30] },
]

const decimalContexts = [
  { aLabel: '小明带的钱', bLabel: '小红带的钱', verb: '有', unit: '元' },
  { aLabel: '红绳', bLabel: '蓝绳', verb: '长', unit: '米' },
  { aLabel: '一袋大米', bLabel: '一袋面粉', verb: '重', unit: '千克' },
  { aLabel: '水桶里的水', bLabel: '水壶里的水', verb: '有', unit: '升' },
]

const decimalPatterns = [
  context => {
    const a = rand(20, 80)
    const b = rand(10, 60)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}${context.verb}${fmtTenths(b)}${context.unit}。一共有多少${context.unit}？`,
      [a / 10, b / 10, (a + b) / 10]
    )
  },
  context => {
    const a = rand(20, 60)
    const b = rand(5, 30)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}比${context.aLabel}多${fmtTenths(b)}${context.unit}。${context.bLabel}有多少${context.unit}？`,
      [a / 10, b / 10, (a + b) / 10]
    )
  },
  context => {
    const a = rand(40, 99)
    const b = rand(10, a - 10)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}比${context.aLabel}少${fmtTenths(b)}${context.unit}。${context.bLabel}有多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
  context => {
    const b = rand(10, 50)
    const a = b + rand(10, 40)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，${context.bLabel}${context.verb}${fmtTenths(b)}${context.unit}。${context.aLabel}比${context.bLabel}多多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
  context => {
    const a = rand(30, 99)
    const b = rand(10, a - 10)
    return problem(
      `${context.aLabel}${context.verb}${fmtTenths(a)}${context.unit}，用去${fmtTenths(b)}${context.unit}，还剩多少${context.unit}？`,
      [a / 10, b / 10, (a - b) / 10]
    )
  },
]

const perimeterContexts = [
  { rect: '长方形花坛', square: '正方形花坛', unit: '米' },
  { rect: '长方形桌面', square: '正方形桌面', unit: '分米' },
  { rect: '长方形菜地', square: '正方形菜地', unit: '米' },
  { rect: '长方形手帕', square: '正方形手帕', unit: '分米' },
]

const perimeterPatterns = [
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    return problem(
      `一个${context.rect}长${length}${context.unit}，宽${width}${context.unit}。它的周长是多少${context.unit}？`,
      [length, width, 2 * (length + width)]
    )
  },
  context => {
    const side = rand(3, 15)
    return problem(
      `一块${context.square}的边长是${side}${context.unit}，它的周长是多少${context.unit}？`,
      [side, 4 * side]
    )
  },
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    const perimeter = 2 * (length + width)
    return problem(
      `一根${perimeter}${context.unit}长的铁丝正好围成一个${context.rect}，长${length}${context.unit}，宽是多少${context.unit}？`,
      [perimeter, length, width]
    )
  },
  context => {
    const side = rand(3, 15)
    const perimeter = 4 * side
    return problem(
      `一根${perimeter}${context.unit}长的铁丝围成一个${context.square}，边长是多少${context.unit}？`,
      [perimeter, side]
    )
  },
  context => {
    const length = rand(5, 20)
    const width = rand(2, length - 1)
    const side = rand(2, 15)
    const rectPerimeter = 2 * (length + width)
    const squarePerimeter = 4 * side
    return problem(
      `一个${context.rect}长${length}${context.unit}，宽${width}${context.unit}；一个${context.square}边长${side}${context.unit}。它们的周长相差多少${context.unit}？`,
      [rectPerimeter, squarePerimeter, Math.abs(rectPerimeter - squarePerimeter)]
    )
  },
]

const grade3 = {
  grade: 3,
  label: '三年级',
  knowledgePoints: [
    {
      id: 'g3-multiply-one',
      label: '多位数乘一位数',
      templates: expandTemplates('g3-multiply-one', multiplyOneContexts, multiplicationPatterns),
    },
    {
      id: 'g3-divide-one',
      label: '除数是一位数的除法',
      templates: expandTemplates('g3-divide-one', divideOneContexts, divisionPatterns),
    },
    {
      id: 'g3-multiply-two',
      label: '两位数乘两位数',
      templates: expandTemplates('g3-multiply-two', multiplyTwoContexts, multiplicationPatterns),
    },
    {
      id: 'g3-decimal-add-sub',
      label: '小数加减法',
      templates: expandTemplates('g3-decimal-add-sub', decimalContexts, decimalPatterns),
    },
    {
      id: 'g3-perimeter',
      label: '长方形和正方形的周长',
      templates: expandTemplates('g3-perimeter', perimeterContexts, perimeterPatterns),
    },
  ],
}

export default grade3
